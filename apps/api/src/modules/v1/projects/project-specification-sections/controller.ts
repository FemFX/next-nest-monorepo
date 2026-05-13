import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';

import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectSpecificationSectionDto,
	CreateProjectSpecificationSectionsDto,
	HandleProjectSpecificationSectionsDto,
	ProjectSpecificationSectionEntity,
	ReorderProjectSpecificationSectionDto,
	UpdateProjectSpecificationSectionDto,
	mapProjectSpecificationSection,
	projectSpecificationSectionInclude,
} from './models';

@ApiTags('project-specification-sections')
@Controller()
export class ProjectSpecificationSectionsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:projectId/specification-sections',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectSpecificationSectionEntity),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getProjectSpecificationSections(projectId: number) {
		return this.prismaService.projectSpecificationSection
			.findMany({
				where: {
					projectId,
				},
				orderBy: { order: 'asc' },
				include: projectSpecificationSectionInclude,
			})
			.then((projectSpecificationSections) =>
				projectSpecificationSections.map(mapProjectSpecificationSection),
			);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/specification-sections',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectSpecificationSectionEntity',
				schema: ProjectSpecificationSectionEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectSpecificationSectionDto',
					schema: CreateProjectSpecificationSectionDto,
				},
			],
		},
	})
	async createProjectSpecificationSection(
		projectId: number,
		data: typeof CreateProjectSpecificationSectionDto.static,
	) {
		const maxLineOrderResult =
			await this.prismaService.projectSpecificationLine.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});
		const maxSectionOrderResult =
			await this.prismaService.projectSpecificationSection.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});

		const maxOrder =
			Math.max(
				maxLineOrderResult._max.order ?? 0,
				maxSectionOrderResult._max.order ?? 0,
			) + 1;

		return this.prismaService.projectSpecificationSection
			.create({
				data: { ...data, order: maxOrder, projectId },
				include: projectSpecificationSectionInclude,
			})
			.then(mapProjectSpecificationSection);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/specification-sections/bulk',
		summary: 'Создать несколько',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectSpecificationSectionsDto',
					schema: CreateProjectSpecificationSectionsDto,
				},
			],
		},
	})
	async createProjectSpecificationSections(
		projectId: number,
		data: typeof CreateProjectSpecificationSectionsDto.static,
	) {
		const maxOrderResult =
			await this.prismaService.projectSpecificationSection.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});

		const maxOrder = (maxOrderResult._max.order ?? 0) + 1;
		const Sections = Array.from({ length: data.count }, () => ({
			projectId,
			value: '',
		}));

		return this.prismaService.projectSpecificationSection.createManyAndReturn({
			data: Sections.map((Section, idx) => ({
				...Section,
				order: maxOrder + idx,
			})),
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/projects/:projectId/specification-sections/reorder',
		summary: 'Сортировать',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					schema: Type.Array(ReorderProjectSpecificationSectionDto),
				},
			],
		},
	})
	async reorderProjectSpecificationSections(
		projectId: number,
		data: (typeof ReorderProjectSpecificationSectionDto.static)[],
	) {
		return this.prismaService
			.$transaction(async (tx) => {
				return Promise.all(
					data.map(({ sectionId: id, order }) =>
						tx.projectSpecificationSection.update({
							where: { id, projectId },
							data: { order },
							include: projectSpecificationSectionInclude,
						}),
					),
				);
			})
			.then((updatedSections) =>
				updatedSections.map(mapProjectSpecificationSection),
			);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/projects/:projectId/specification-sections/bulk',
		summary: 'Редактировать несколько',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'HandleProjectSpecificationSectionsDto',
					schema: HandleProjectSpecificationSectionsDto,
				},
			],
		},
	})
	async handleProjectSpecificationSections(
		projectId: number,
		{
			dataToCreate,
			dataToDelete,
			dataToUpdate,
		}: typeof HandleProjectSpecificationSectionsDto.static,
	) {
		const maxLineOrderResult =
			await this.prismaService.projectSpecificationLine.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});
		const maxSectionOrderResult =
			await this.prismaService.projectSpecificationSection.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});

		const maxOrder =
			Math.max(
				maxLineOrderResult._max.order ?? 0,
				maxSectionOrderResult._max.order ?? 0,
			) + 1;

		return this.prismaService.$transaction(async (tx) => {
			if (dataToDelete && dataToDelete.length > 0) {
				await tx.projectSpecificationSection.deleteMany({
					where: {
						projectId,
						id: { in: dataToDelete.map((item) => item.id) },
					},
				});
				const remainingLines = await tx.projectSpecificationLine.findMany({
					where: { projectId },
					orderBy: { order: 'asc' },
				});
				const remainingSections = await tx.projectSpecificationSection.findMany(
					{
						where: { projectId },
						orderBy: { order: 'asc' },
					},
				);

				await Promise.all(
					[
						...remainingLines.map((item) => ({ ...item, lineId: item.id })),
						...remainingSections.map((item) => ({
							...item,
							sectionId: item.id,
						})),
					]
						.sort((a, b) => a.order - b.order)
						.map((line, index) => {
							if ((line as { lineId?: number }).lineId) {
								return tx.projectSpecificationLine.update({
									where: { id: line.id },
									data: { order: index + 1 },
								});
							}
							if ((line as { sectionId?: number }).sectionId) {
								return tx.projectSpecificationSection.update({
									where: { id: line.id },
									data: { order: index + 1 },
								});
							}
						}),
				);
			}
			if (dataToUpdate && dataToUpdate.length > 0) {
				await Promise.all(
					dataToUpdate.map(({ id, value }) =>
						tx.projectSpecificationSection.update({
							where: { id },
							data: { value },
						}),
					),
				);
			}
			if (dataToCreate && dataToCreate.length > 0) {
				return tx.projectSpecificationSection.createManyAndReturn({
					data: dataToCreate.map((item, idx) => ({
						...item,
						order: maxOrder + idx,
						projectId,
					})),
				});
			}
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-specification-sections/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectSpecificationSectionEntity',
				schema: ProjectSpecificationSectionEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectSpecificationSectionDto',
					schema: UpdateProjectSpecificationSectionDto,
				},
			],
		},
	})
	async updateProjectSpecificationSection(
		id: number,
		data: typeof UpdateProjectSpecificationSectionDto.static,
	) {
		return this.prismaService.projectSpecificationSection
			.update({
				where: { id },
				data,
				include: projectSpecificationSectionInclude,
			})
			.then(mapProjectSpecificationSection);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-specification-sections/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectSpecificationSectionEntity',
				schema: ProjectSpecificationSectionEntity,
			},
			request: [idParam({ name: 'id' })],
		},
	})
	async deleteProjectSpecificationSection(id: number) {
		return this.prismaService.projectSpecificationSection
			.delete({
				where: { id },
				include: projectSpecificationSectionInclude,
			})
			.then(mapProjectSpecificationSection);
	}
}
