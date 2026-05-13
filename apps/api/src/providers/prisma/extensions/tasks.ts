import { ForbiddenException } from '@nestjs/common';
import {
	Attachment,
	AuditableEntity,
	Prisma,
	PrismaClient,
	TaskMemberRole,
	TaskOnEntity,
} from '@prisma/client';
import { recursiveRemoveNull } from 'src/libs/recursive-remove-null';
import { AuditableTask } from 'src/modules/v1/polymorphic/audit-trails/mappers/auditable-task';
import {
	DelegateTaskDto,
	ReorderTasksDto,
	TaskEntity,
	TaskEntityProps,
	mapTask,
	taskInclude,
} from 'src/modules/v1/tasks/tasks/models';
import { auditTrailsExtension } from './audit-trails';

const xPrisma = new PrismaClient().$extends(auditTrailsExtension);

export const tasksExtension = Prisma.defineExtension({
	name: 'tasks',
	query: {
		task: {
			async $allOperations({ args, operation, query }) {
				let previousTask: typeof TaskEntity.static | undefined = undefined;

				if (operation === 'update') {
					const prev = await xPrisma.task.findUniqueOrThrow({
						where: { id: args.where.id },
						include: taskInclude,
					});
					previousTask = mapTask(prev);
				}

				const result = await query(args);

				if (
					result &&
					typeof result === 'object' &&
					'entities' in result &&
					'attachments' in result &&
					'id' in result
				) {
					const entity = mapTask(result as TaskEntityProps);

					if (operation === 'create') {
						const performerId = args.data?.ownerId || entity.ownerId;
						if (performerId) {
							await xPrisma.auditTrail.collect({
								entity: { type: AuditableEntity.Task, id: result.id as number },
								action: 'задача создана',
								performerId,
								before: recursiveRemoveNull(new AuditableTask()),
								after: recursiveRemoveNull(
									new AuditableTask({
										...entity,
										attachments: result.attachments,
										entities: result.entities,
									} as typeof TaskEntity.static & {
										attachments?: Pick<Attachment, 'id' | 'title'>[];
										entities?: Pick<
											TaskOnEntity,
											'projectId' | 'contactId' | 'architecturalProjectId'
										>[];
									}),
								),
							});
						}
					}
					if (operation === 'update' && entity.ownerId) {
						await xPrisma.auditTrail.collect({
							entity: { type: AuditableEntity.Task, id: result.id as number },
							action: 'задача обновлена',
							performerId: entity.ownerId,
							before: recursiveRemoveNull(new AuditableTask(previousTask)),
							after: recursiveRemoveNull(new AuditableTask(entity)),
						});
					}
				}
				return result;
			},
		},
	},
	model: {
		task: {
			/**
			 * Получение списка опций задач
			 */
			findOptions: async () => {
				return xPrisma.task
					.findMany({
						select: { id: true, title: true },
						orderBy: [{ id: 'desc' }],
					})
					.then((tasks) =>
						tasks.map((task) => ({
							value: task.id.toString(),
							content: `${task.id}. ${task.title}`,
						})),
					);
			},
			/**
			 * Отклонение задачи с указанием причины
			 */
			reject: async (id: number, rejectReason: string) => {
				return xPrisma.task
					.update({
						where: { id },
						data: {
							status: 'InProgress',
							lifeCycleStatusEvents: {
								create: {
									status: 'InProgress',
									rejectReason,
								},
							},
						},
						include: taskInclude,
					})
					.then(mapTask);
			},
			/**
			 * Изменение порядка задач
			 */
			reorder: async ({ data }: typeof ReorderTasksDto.static) => {
				return xPrisma.$transaction(async (tx) => {
					return Promise.all(
						data.map(async ({ taskId: id, order, status }) => {
							const previousTask = await tx.task.findUniqueOrThrow({
								where: { id },
								select: { status: true },
							});
							const updatedTask = await tx.task.update({
								where: { id },
								data: {
									order,
									status,
								},
								include: taskInclude,
							});
							if (status !== undefined && previousTask?.status !== status) {
								await tx.taskLifeCycleStatusEvent.create({
									data: {
										taskId: id,
										status,
									},
								});
							}

							return mapTask(updatedTask);
						}),
					);
				});
			},
			/**
			 * Делегирование задачи другому пользователю
			 */
			delegate: async (
				id: number,
				data: typeof DelegateTaskDto.static,
				currentUserId: number,
			) => {
				return xPrisma.$transaction(async (tx) => {
					// TODO: move to controller
					const hasAccess = await tx.taskMember.findUnique({
						where: {
							role: { in: [TaskMemberRole.Creator, TaskMemberRole.Assignee] },
							taskId_userId: { taskId: id, userId: currentUserId },
						},
					});
					if (!hasAccess) {
						throw new ForbiddenException();
					}

					await tx.taskMember.update({
						where: { taskId_userId: { taskId: id, userId: currentUserId } },
						data: { role: TaskMemberRole.CoAssignee },
					});

					await tx.taskMember.upsert({
						where: {
							taskId_userId: { taskId: id, userId: data.userId },
						},
						update: { role: TaskMemberRole.Assignee },
						create: {
							role: TaskMemberRole.Assignee,
							taskId: id,
							userId: data.userId,
						},
					});

					return xPrisma.task
						.findUniqueOrThrow({ where: { id }, include: taskInclude })
						.then(mapTask);
				});
			},
		},
	},
});
