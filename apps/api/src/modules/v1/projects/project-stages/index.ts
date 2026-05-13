import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connect } from 'src/libs/prisma';
import { OptionsItemDto, idParam, idType } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectStageDto,
	ProjectStageEntity,
	ReorderProjectStageDto,
	UpdateProjectStageDto,
	mapProjectStage,
	projectStageInclude,
} from './models';

@ApiTags('projects-stages')
@Controller()
export class ProjectStagesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-stages/options',
		summary: 'Опции',
		validate: {
			response: {
				schema: Type.Array(OptionsItemDto),
			},
			request: [
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(idType()),
				},
			],
		},
	})
	async getProjectStageOptions(projectId?: number) {
		return this.prismaService.projectStage.findOptions({ projectId });
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:projectId/stages',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectStageEntity),
			},
			request: [
				{
					name: 'projectId',
					type: 'param',
					schema: idType(),
				},
			],
		},
	})
	async getProjectStages(projectId: number) {
		return this.prismaService.projectStage
			.findMany({
				where: { projectId },
				include: projectStageInclude,
				orderBy: { order: 'asc' },
			})
			.then((projectStages) => projectStages.map(mapProjectStage));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-stages/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ProjectStageEntity',
				schema: ProjectStageEntity,
			},
			request: [idParam()],
		},
	})
	async getProjectStage(id: number) {
		return this.prismaService.projectStage
			.findUniqueOrThrow({ where: { id }, include: projectStageInclude })
			.then(mapProjectStage);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project/:projectId/stages',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectStageEntity',
				schema: ProjectStageEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectStageDto',
					schema: CreateProjectStageDto,
				},
			],
		},
	})
	async createProjectStage(
		projectId: number,
		{ works, stageId, ...data }: typeof CreateProjectStageDto.static,
	) {
		return this.prismaService.$transaction(async (tx) => {
			const maxOrderResult = await tx.projectStage.aggregate({
				where: { projectId },
				_max: { order: true },
			});
			const stage = await tx.stage.findUniqueOrThrow({
				where: { id: stageId },
				select: { checklistItems: true },
			});

			const newOrder = (maxOrderResult._max.order ?? -1) + 1;
			const projectStage = await tx.projectStage.create({
				data: {
					...data,
					order: newOrder,
					project: connect(projectId),
					stage: connect(stageId),
					checklistItems: {
						createMany: {
							data: stage.checklistItems.map((item) => ({ title: item })),
						},
					},
				},
				include: projectStageInclude,
			});

			if (works && works.length > 0) {
				const projectWorks = await tx.projectWork.createManyAndReturn({
					data: works.map(
						(
							{
								resources,
								subcontractorIds,
								volume,
								unitPrice,
								workPrice,
								materialPrice,
								otherExpenses,
								...item
							},
							index,
						) => ({
							stageId: projectStage.id,
							...item,
							planVolume: volume,
							actualVolume: volume,
							planUnitPrice: unitPrice,
							actualUnitPrice: unitPrice,
							order: index,
							actualWorkPrice: workPrice || 0,
							planWorkPrice: workPrice || 0,
							actualMaterialPrice: materialPrice || 0,
							planMaterialPrice: materialPrice || 0,
							actualOtherExpenses: otherExpenses || 0,
							planOtherExpenses: otherExpenses || 0,
							startedAt: item.startedAt ?? new Date(),
							completedAt: item.completedAt ?? new Date().addDays(5),
							factStartedAt: item.startedAt ?? new Date(),
							factCompletedAt: item.completedAt ?? new Date().addDays(5),
						}),
					),
				});

				for (const [index, work] of works.entries()) {
					const projectWorkId = projectWorks[index].id;
					const referenceWork = await tx.work.findUniqueOrThrow({
						where: { id: work.workId },
						select: { checklistItems: true },
					});

					await tx.projectWorkChecklistItem.createMany({
						data: referenceWork.checklistItems.map((item) => ({
							title: item,
							workId: projectWorkId,
						})),
					});
					if (work.subcontractorIds && work.subcontractorIds.length > 0) {
						await tx.subcontractorOnProjectWork.createMany({
							data: work.subcontractorIds.map((subcontractorId) => ({
								projectWorkId,
								subcontractorId,
							})),
						});
					}

					if (work.resources && work.resources.length > 0) {
						await tx.projectResource.createMany({
							data: work.resources.map(
								({ isInteger, unitPrice, volume, ...resource }) => ({
									...resource,
									planVolume: volume,
									actualVolume: volume,
									planUnitPrice: unitPrice,
									actualUnitPrice: unitPrice,
									workId: projectWorkId,
								}),
							),
						});
					}
				}
			}

			return mapProjectStage(projectStage);
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-stages/reorder',
		summary: 'Сортировать',
		validate: {
			response: {
				schema: Type.Array(ProjectStageEntity),
			},
			request: [
				{
					type: 'body',
					schema: Type.Array(ReorderProjectStageDto),
				},
			],
		},
	})
	async reorderProjectStages(data: (typeof ReorderProjectStageDto.static)[]) {
		return this.prismaService
			.$transaction(async (tx) => {
				return await Promise.all(
					data.map(({ stageId: id, order }) =>
						tx.projectStage.update({
							where: { id },
							data: { order },
							include: projectStageInclude,
						}),
					),
				);
			})
			.then((projectStages) => projectStages.map(mapProjectStage));
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-stages/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectStageEntity',
				schema: ProjectStageEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectStageDto',
					schema: UpdateProjectStageDto,
				},
			],
		},
	})
	async updateProjectStage(
		id: number,
		data: typeof UpdateProjectStageDto.static,
	) {
		return this.prismaService.projectStage
			.update({ where: { id }, data, include: projectStageInclude })
			.then(mapProjectStage);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-stages/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectStageEntity',
				schema: ProjectStageEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectStage(id: number) {
		return await this.prismaService.projectStage
			.delete({
				where: { id },
				include: projectStageInclude,
			})
			.then(mapProjectStage);
	}
}
