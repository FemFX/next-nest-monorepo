import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProjectStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import dayjs from 'dayjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { CreateGanttLinkDto } from './dto/create-gantt-link.dto';
import { UpdateGanttWorkDto } from './dto/update-gantt-work.dto';
import { GanttDataResponse } from './entities/gantt-data-response.entity';
import { GanttLinkEntity, mapGanttLink } from './entities/gantt-link.entity';
import { GanttTaskEntity, mapGanttTask } from './entities/gantt-task.entity';

@ApiTags('projects')
@Controller()
export class GanttController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:id/gantt',
		summary: 'Получить данные',
		validate: {
			response: { schema: GanttDataResponse },
			request: [idParam()],
		},
	})
	async getGanttData(id: number) {
		return this.prismaService.project
			.findFirstOrThrow({
				where: { id },
				select: {
					deadline: true,
					contractSignedDate: true,
					contractDuration: true,
					agreements: {
						where: { signedDate: { not: null } },
						select: { durationChange: true },
					},
					stages: {
						where: { isCanceled: false },
						orderBy: { order: 'asc' },
						select: {
							id: true,
							order: true,
							isOverhead: true,
							stage: {
								select: {
									title: true,
								},
							},
							works: {
								where: { isCanceled: false },
								orderBy: { order: 'asc' },
								select: {
									id: true,
									status: true,
									order: true,
									dependentWorks: { select: { dependsOnWorkId: true } },
									work: { select: { title: true } },
									startedAt: true,
									completedAt: true,
									factStartedAt: true,
									factCompletedAt: true,
									isOverhead: true,
								},
							},
						},
					},
				},
			})
			.then((data) => {
				const tasks: (typeof GanttTaskEntity.static)[] = [];
				const links: (typeof GanttLinkEntity.static)[] = [];

				for (const stage of data.stages) {
					tasks.push(
						mapGanttTask({
							type: 'stage',
							id: stage.id,
							isOverhead: stage.isOverhead,
							startedAt:
								stage.works.length > 0
									? new Date(
											Math.min(
												...stage.works
													.map((e) => e.factStartedAt?.getTime())
													.filter((e) => e !== undefined),
											),
										)
									: new Date(),
							completedAt:
								stage.works.length > 0
									? new Date(
											Math.max(
												...stage.works
													.map((e) => e.factCompletedAt?.getTime())
													.filter((e) => e !== undefined),
											),
										)
									: new Date().addDays(5),
							planStartedAt:
								stage.works.length > 0
									? new Date(
											Math.min(
												...stage.works.map((e) => e.startedAt.getTime()),
											),
										)
									: new Date(),
							planCompletedAt:
								stage.works.length > 0
									? new Date(
											Math.max(
												...stage.works.map((e) => e.completedAt.getTime()),
											),
										)
									: new Date().addDays(5),
							title: stage.stage.title,
							order: stage.order,
						}),
					);

					for (const work of stage.works) {
						tasks.push(
							mapGanttTask({
								type: 'work',
								id: work.id,
								startedAt: work.factStartedAt,
								completedAt: work.factCompletedAt,
								planStartedAt: work.startedAt,
								planCompletedAt: work.completedAt,
								title: work.work.title,
								parentId: stage.id,
								order: work.order,
								status: work.status,
								isOverhead: work.isOverhead,
							}),
						);
						for (const dep of work.dependentWorks) {
							links.push(
								mapGanttLink({
									source: dep.dependsOnWorkId,
									target: work.id,
								}),
							);
						}
					}
				}

				return {
					deadline: data.deadline ?? undefined,
					realDeadline: data.contractSignedDate
						? dayjs(data.contractSignedDate)
								.add(
									data.contractDuration +
										data.agreements.reduce((a, b) => a + b.durationChange, 0),
									'day',
								)
								.toDate()
						: undefined,
					tasks,
					links,
				};
			});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/gantt-works/:id',
		summary: 'Обновить работу',
		validate: {
			response: { schema: Type.Object({ action: Type.Literal('updated') }) },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateGanttWorkDto',
					schema: UpdateGanttWorkDto,
				},
			],
		},
	})
	async updateGanttWork(
		id: number,
		{ shouldUpdateDependencies, ...data }: typeof UpdateGanttWorkDto.static,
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
					factCompletedAt: true,
					factStartedAt: true,
					dependsOn: true,
					stage: { select: { project: { select: { status: true } } } },
				},
			});
			const projectStatus = existingWork.stage.project.status;
			const oldStartDate = existingWork.factStartedAt ?? existingWork.startedAt;
			const newStartDate = data.startDate
				? new Date(data.startDate)
				: oldStartDate;
			const dateOffset = newStartDate.getTime() - oldStartDate.getTime();

			await tx.projectWork.update({
				where: { id },
				data: {
					stageId: data.parentId ?? undefined,
					factStartedAt: data.startDate?.toISOString(),
					factCompletedAt: data.endDate?.toISOString(),
					...(projectStatus === ProjectStatus.Draft
						? {
								startedAt: data.startDate?.toISOString(),
								completedAt: data.endDate?.toISOString(),
							}
						: {}),
				},
			});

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
							factCompletedAt: true,
							factStartedAt: true,
						},
					});

					await Promise.all(
						dependentWorks.map((dependentWork) =>
							tx.projectWork.update({
								where: { id: dependentWork.id },
								data: {
									factStartedAt: new Date(
										(
											dependentWork.factStartedAt ?? dependentWork.startedAt
										).getTime() + dateOffset,
									).toISOString(),
									factCompletedAt: new Date(
										(
											dependentWork.factCompletedAt ?? dependentWork.completedAt
										).getTime() + dateOffset,
									).toISOString(),
									...(projectStatus === ProjectStatus.Draft
										? {
												startedAt: new Date(
													dependentWork.startedAt.getTime() + dateOffset,
												).toISOString(),
												completedAt: new Date(
													dependentWork.completedAt.getTime() + dateOffset,
												).toISOString(),
											}
										: {}),
								},
							}),
						),
					);
				}
			}

			return {
				action: 'updated' as const,
			};
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/gantt-links',
		summary: 'Создать связь',
		validate: {
			response: {
				schema: Type.Object({
					tid: Type.String(),
					action: Type.Literal('inserted'),
				}),
			},
			request: [
				{
					type: 'body',
					name: 'CreateGanttLinkDto',
					schema: CreateGanttLinkDto,
				},
			],
		},
	})
	async createGanttLink(data: typeof CreateGanttLinkDto.static) {
		await this.prismaService.projectWorkDependency.create({
			data: { dependsOnWorkId: data.source, dependentWorkId: data.target },
		});
		return {
			tid: `link-${data.source}-${data.target}`,
			action: 'inserted' as const,
		};
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/gantt-links/:source/:target',
		summary: 'Удалить связь',
		validate: {
			response: { schema: Type.Object({ action: Type.Literal('deleted') }) },
			request: [idParam({ name: 'source' }), idParam({ name: 'target' })],
		},
	})
	async deleteGanttLink(source: number, target: number) {
		await this.prismaService.projectWorkDependency.delete({
			where: {
				dependentWorkId_dependsOnWorkId: {
					dependsOnWorkId: source,
					dependentWorkId: target,
				},
			},
		});

		return {
			action: 'deleted' as const,
		};
	}
}
