import { Controller, Inject, NotFoundException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

import { ProjectStatus, ProjectWorkStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { createMany } from 'src/libs/prisma';
import { idParam, idType } from 'src/libs/typebox';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import { notificationKey } from '../../profile/notifications/key';
import {
	CreateProjectWorkDto,
	DeleteProjectWorkRelationDto,
	ProjectWorkEntity,
	ProjectWorkOptionEntity,
	ReorderProjectWorkDto,
	SwapProjectWorkDto,
	UpdateProjectWorkDto,
	mapProjectWork,
	projectWorkInclude,
} from './models';

@ApiTags('projects-works')
@Controller()
export class ProjectWorksController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-works/options',
		summary: 'Опции',
		validate: {
			response: {
				schema: Type.Array(ProjectWorkOptionEntity),
			},
			request: [
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(idType()),
				},
				{
					type: 'query',
					name: 'stageId',
					schema: Type.Optional(idType()),
				},
			],
		},
	})
	async getProjectWorkOptions(projectId?: number, stageId?: number) {
		return this.prismaService.projectWork
			.findMany({
				where: { isCanceled: false, stageId, stage: { projectId } },
				include: projectWorkInclude,
			})
			.then((projectWorks) =>
				projectWorks.map(
					(projectWork) =>
						({
							value: projectWork.id.toString(),
							content: projectWork.work.title,
							data: mapProjectWork(projectWork),
						}) as typeof ProjectWorkOptionEntity.static,
				),
			);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-works',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectWorkEntity),
			},
			request: [
				{
					name: 'stageId',
					type: 'query',
					schema: Type.Optional(idType()),
				},
				{
					name: 'projectId',
					type: 'query',
					schema: Type.Optional(idType()),
				},
			],
		},
	})
	async getProjectWorks(stageId?: number, projectId?: number) {
		return this.prismaService.projectWork
			.findMany({
				where: {
					stageId,
					stage: projectId ? { projectId } : undefined,
				},
				include: projectWorkInclude,
				orderBy: [{ startedAt: 'asc' }, { order: 'asc' }],
			})
			.then((projectWorks) => projectWorks.map(mapProjectWork));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-works/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ProjectWorkEntity',
				schema: ProjectWorkEntity,
			},
			request: [idParam()],
		},
	})
	async getProjectWork(id: number) {
		return this.prismaService.projectWork
			.findUniqueOrThrow({ where: { id }, include: projectWorkInclude })
			.then(mapProjectWork);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project-stages/:stageId/works',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectWorkEntity',
				schema: ProjectWorkEntity,
			},
			request: [
				idParam({ name: 'stageId' }),
				{
					type: 'body',
					schema: CreateProjectWorkDto,
					name: 'CreateProjectWorkDto',
				},
			],
		},
	})
	async createProjectWork(
		stageId: number,
		{
			resources,
			subcontractorIds,
			volume,
			unitPrice,
			workPrice,
			materialPrice,
			otherExpenses,
			...data
		}: typeof CreateProjectWorkDto.static,
	) {
		const work = await this.prismaService.work.findUniqueOrThrow({
			where: { id: data.workId },
			select: { checklistItems: true },
		});
		return this.prismaService.projectWork
			.create({
				data: {
					...data,
					stageId,
					planVolume: volume,
					actualVolume: volume,
					planUnitPrice: unitPrice,
					actualUnitPrice: unitPrice,
					actualWorkPrice: workPrice || 0,
					planWorkPrice: workPrice || 0,
					actualMaterialPrice: materialPrice || 0,
					planMaterialPrice: materialPrice || 0,
					actualOtherExpenses: otherExpenses || 0,
					planOtherExpenses: otherExpenses || 0,
					startedAt: data.startedAt ?? new Date(),
					completedAt: data.completedAt ?? new Date().addDays(5),
					factStartedAt: data.startedAt ?? new Date(),
					factCompletedAt: data.completedAt ?? new Date().addDays(5),
					resources: createMany(
						resources?.map(({ isInteger, volume, unitPrice, ...e }) => ({
							...e,
							planVolume: volume,
							actualVolume: volume,
							planUnitPrice: unitPrice,
							actualUnitPrice: unitPrice,
						})),
					),
					subcontractors: {
						create: subcontractorIds?.map((subcontractorId) => ({
							subcontractorId,
						})),
					},
					checklistItems: {
						createMany: {
							data: work.checklistItems.map((item) => ({ title: item })),
						},
					},
				},
				include: projectWorkInclude,
			})
			.then(mapProjectWork);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project-stages/:stageId/works/:id/swap',
		summary: 'Переставить',
		validate: {
			request: [
				idParam({ name: 'stageId' }),
				idParam(),
				{
					type: 'body',
					schema: SwapProjectWorkDto,
					name: 'SwapProjectWorkDto',
				},
			],
		},
	})
	async swapProjectWork(
		stageId: number,
		id: number,
		{ order1, order2 }: typeof SwapProjectWorkDto.static,
	) {
		const recordToSwap = await this.prismaService.projectWork.findFirst({
			where: { order: order2, stageId },
			select: { id: true },
		});
		if (!recordToSwap) {
			throw new NotFoundException();
		}
		await this.prismaService.$transaction(async (tx) => {
			tx.projectWork.update({
				where: { id },
				data: { order: order2 },
			});
			tx.projectWork.update({
				where: { id: recordToSwap.id },
				data: { order: order1 },
			});
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-works/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectWorkEntity',
				schema: ProjectWorkEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectWorkDto',
					schema: UpdateProjectWorkDto,
				},
			],
		},
	})
	async updateProjectWork(
		id: number,
		{
			dependencies,
			resourcesCoefficient,
			subcontractorIds,
			shouldUpdateDependencies,
			volume,
			unitPrice,
			workPrice,
			materialPrice,
			otherExpenses,
			...data
		}: typeof UpdateProjectWorkDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.$transaction(async (tx) => {
			const getAllDependentWorks = async (
				workId: number,
				visited: Set<number> = new Set(),
			): Promise<number[]> => {
				if (visited.has(workId)) {
					return [];
				}
				visited.add(workId);

				const directDependents = await tx.projectWorkDependency.findMany({
					where: { dependsOnWorkId: workId },
					select: { dependentWorkId: true },
				});

				let allDependents: number[] = [];

				for (const dep of directDependents) {
					allDependents.push(dep.dependentWorkId);
					const subDependents = await getAllDependentWorks(
						dep.dependentWorkId,
						visited,
					);
					allDependents = allDependents.concat(subDependents);
				}

				return allDependents;
			};

			const existingWork = await tx.projectWork.findUniqueOrThrow({
				where: { id },
				select: {
					id: true,
					startedAt: true,
					completedAt: true,
					dependsOn: true,
					planVolume: true,
					actualVolume: true,
					planUnitPrice: true,
					actualUnitPrice: true,
					actualMaterialPrice: true,
					actualOtherExpenses: true,
					actualWorkPrice: true,
					planMaterialPrice: true,
					planOtherExpenses: true,
					planWorkPrice: true,
					stage: { select: { projectId: true } },
				},
			});
			const project = await tx.project.findUniqueOrThrow({
				where: { id: existingWork.stage.projectId },
				select: { status: true },
			});

			const updateData = {
				...data,
				actualUnitPrice: unitPrice ?? existingWork.actualUnitPrice,
				actualVolume: volume ?? existingWork.actualVolume,
				actualWorkPrice: workPrice ?? existingWork.actualWorkPrice,
				actualMaterialPrice: materialPrice ?? existingWork.actualMaterialPrice,
				actualOtherExpenses: otherExpenses ?? existingWork.actualOtherExpenses,
				...(project.status === ProjectStatus.Draft && {
					planUnitPrice: unitPrice ?? existingWork.planUnitPrice,
					planVolume: volume ?? existingWork.planVolume,
					planWorkPrice: workPrice ?? existingWork.planWorkPrice,
					planMaterialPrice: materialPrice ?? existingWork.planMaterialPrice,
					planOtherExpenses: otherExpenses ?? existingWork.planOtherExpenses,
				}),
			};

			const oldStartDate = existingWork.startedAt;
			const newStartDate = data.startedAt
				? new Date(data.startedAt)
				: oldStartDate;
			const dateOffset = newStartDate.getTime() - oldStartDate.getTime();

			const work = await tx.projectWork.update({
				where: { id },
				data: updateData,
				include: projectWorkInclude,
			});
			const entity = mapProjectWork(work);

			if (dateOffset !== 0 && shouldUpdateDependencies) {
				const dependentWorkIds = await getAllDependentWorks(id);

				if (dependentWorkIds.length > 0) {
					const uniqueDependentWorkIds = Array.from(new Set(dependentWorkIds));

					const dependentWorks = await tx.projectWork.findMany({
						where: { id: { in: uniqueDependentWorkIds } },
						select: {
							id: true,
							startedAt: true,
							completedAt: true,
						},
					});

					await Promise.all(
						dependentWorks.map((dependentWork) =>
							tx.projectWork.update({
								where: { id: dependentWork.id },
								data: {
									startedAt: new Date(
										dependentWork.startedAt.getTime() + dateOffset,
									),
									completedAt: new Date(
										dependentWork.completedAt.getTime() + dateOffset,
									),
								},
							}),
						),
					);
				}
			}

			if (dependencies) {
				const existingDependencyIds = new Set(
					work.dependentWorks.map((dep) => dep.dependsOnWorkId),
				);

				const dependenciesToDelete = work.dependentWorks
					.filter((dep) => !dependencies.includes(dep.dependsOnWorkId))
					.map((dep) => dep.dependsOnWorkId);
				const dependenciesToCreate = dependencies
					.filter((dep) => !existingDependencyIds.has(dep))
					.map((dependsOnWorkId) => ({
						dependsOnWorkId,
						dependentWorkId: work.id,
					}));

				if (dependenciesToDelete.length > 0) {
					await tx.projectWorkDependency.deleteMany({
						where: {
							dependentWorkId: id,
							dependsOnWorkId: { in: dependenciesToDelete },
						},
					});
				}
				if (dependenciesToCreate.length > 0) {
					await tx.projectWorkDependency.createMany({
						data: dependenciesToCreate,
					});
				}
			}
			if (subcontractorIds && subcontractorIds.length > 0) {
				const existingSubcontractorIds = new Set(
					entity.subcontractors.map((sub) => sub.id),
				);

				const subcontractorsToDelete = entity.subcontractors
					.filter((sub) => !subcontractorIds.includes(sub.id))
					.map((sub) => sub.id);
				const subcontractorsToCreate = subcontractorIds
					.filter((id) => !existingSubcontractorIds.has(id))
					.map((subcontractorId) => ({
						subcontractorId,
						projectWorkId: entity.id,
					}));

				if (subcontractorsToDelete.length > 0) {
					await tx.subcontractorOnProjectWork.deleteMany({
						where: {
							projectWorkId: entity.id,
							subcontractorId: { in: subcontractorsToDelete },
						},
					});
				}
				if (subcontractorsToCreate.length > 0) {
					await tx.subcontractorOnProjectWork.createMany({
						data: subcontractorsToCreate,
					});
				}
			}
			if (resourcesCoefficient) {
				const resourcesForUpdate = await tx.projectResource.findMany({
					where: { workId: id },
					select: {
						id: true,
						planVolume: true,
						actualVolume: true,
						resource: { select: { isInteger: true } },
					},
				});

				if (resourcesForUpdate && resourcesForUpdate.length > 0) {
					await Promise.all(
						resourcesForUpdate.map(async (resource) => {
							if (project.status === 'Draft') {
								let newVolume = resource.planVolume.mul(resourcesCoefficient);
								if (resource.resource.isInteger) {
									newVolume = newVolume.ceil();
								}

								await tx.projectResource.update({
									where: { id: resource.id },
									data: {
										planVolume: newVolume,
										actualVolume: newVolume,
									},
								});
							} else {
								const newActualVolume =
									resource.actualVolume.mul(resourcesCoefficient);
								await tx.projectResource.update({
									where: { id: resource.id },
									data: {
										actualVolume: resource.resource.isInteger
											? newActualVolume.ceil()
											: newActualVolume,
									},
								});
							}
						}),
					);
				}
			}
			if (data.status) {
				await this.notifyProjectMembersAboutStageTransition(
					entity.stageId,
					tx as EnhancedPrismaClient,
				);
			}
			return entity;
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-works/reorder/bulk',
		summary: 'Сортировать',
		validate: {
			response: {
				schema: Type.Array(ProjectWorkEntity),
			},
			request: [
				{
					type: 'body',
					schema: Type.Array(ReorderProjectWorkDto),
				},
			],
		},
	})
	async reorderProjectWorks(data: (typeof ReorderProjectWorkDto.static)[]) {
		return this.prismaService
			.$transaction(async (tx) =>
				Promise.all(
					data.map(({ workId: id, order, stageId }) =>
						tx.projectWork.update({
							where: { id },
							data: { order, stageId },
							include: projectWorkInclude,
						}),
					),
				),
			)
			.then((projectWorks) => projectWorks.map(mapProjectWork));
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-works/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectWorkEntity',
				schema: ProjectWorkEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectWork(id: number) {
		return this.prismaService.$transaction(async (tx) => {
			const workToDelete = await tx.projectWork.findUniqueOrThrow({
				where: { id },
				include: projectWorkInclude,
			});
			await tx.projectWork.delete({
				where: { id },
			});
			await tx.projectWork.updateMany({
				where: {
					stageId: workToDelete.stageId,
					order: { gt: workToDelete.order },
				},
				data: {
					order: {
						decrement: 1,
					},
				},
			});
			return mapProjectWork(workToDelete);
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-works/:id/unlink',
		summary: 'Удалить связь',
		validate: {
			request: [
				idParam(),
				{
					type: 'body',
					schema: DeleteProjectWorkRelationDto,
				},
			],
		},
	})
	async deleteProjectWorkDependency(
		id: number,
		data: typeof DeleteProjectWorkRelationDto.static,
	) {
		return this.prismaService.projectWorkDependency.delete({
			where: {
				dependentWorkId_dependsOnWorkId: {
					dependentWorkId: id,
					dependsOnWorkId: data.dependencyId,
				},
			},
		});
	}
	private async notifyProjectMembersAboutStageTransition(
		stageId: number,
		tx: EnhancedPrismaClient,
	) {
		const key = notificationKey.projects.reminder.stageStatus;

		const stage = await tx.projectStage.findUniqueOrThrow({
			where: { id: stageId },
			include: {
				stage: { select: { title: true } },
				project: {
					select: {
						title: true,
						members: {
							select: {
								user: true,
							},
						},
					},
				},
				works: {
					select: {
						status: true,
					},
				},
			},
		});

		const nextStage = await tx.projectStage.findFirst({
			where: { order: stage.order + 1 },
			include: {
				stage: { select: { title: true } },
				project: {
					select: {
						title: true,
						members: {
							select: {
								user: true,
							},
						},
					},
				},
				works: {
					select: {
						status: true,
					},
				},
			},
		});

		const statuses = stage.works.map((work) => work.status);
		let stageStatus: ProjectWorkStatus;

		if (statuses.every((status) => status === ProjectWorkStatus.Completed)) {
			stageStatus = ProjectWorkStatus.Completed;
		} else if (
			statuses.some((status) => status === ProjectWorkStatus.InProgress)
		) {
			stageStatus = ProjectWorkStatus.InProgress;
		} else {
			stageStatus = ProjectWorkStatus.Open;
		}
		if (
			stageStatus === ProjectWorkStatus.Completed &&
			nextStage &&
			!nextStage.works
				.map((work) => work.status)
				.every((status) => status === ProjectWorkStatus.Completed)
		) {
			const userIDs = stage.project.members
				// .filter((member) => member.user.role !== Role.Client)
				.map((member) => member.user.id);

			for (const userId of userIDs) {
				// const existingNotification =
				// 	await tx.notification.findFirst({
				// 		where: {
				// 			projectId: stage.projectId,
				// 			userId: userId,
				// 			key,
				// 		},
				// 	});

				// if (existingNotification) {
				// 	continue;
				// }

				await tx.notification.create({
					data: {
						userId,
						projectId: stage.projectId,
						key,
						title: `Объект ${stage.project.title} перешел на новый этап: ${nextStage.stage.title}`,
						content: `Объект "${stage.project.title}" перешел на этап "${nextStage.stage.title}".`,
					},
				});
			}
		}
	}
}
