import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import {
	AttachmentableEntity,
	Prisma,
	TaskMemberRole,
	TaskStatus,
	TaskableEntity,
} from '@prisma/client';
import { getTaskStats, getTopAssignee } from '@prisma/client/sql';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { createMany } from 'src/libs/prisma';
import { OptionsItemDto, idParam, idType, t } from 'src/libs/typebox';
import { PusherService } from 'src/modules/v4/pusher/pusher.service';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { taskableToEntityIdKeyMapper } from 'src/providers/prisma/mappers';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	ProcessTaskLabelRelationsDto,
	TaskLabelEntity,
	mapTaskLabel,
} from '../../../v2/(tasks)/task-labels/task-labels.models';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import { notificationKey } from '../../profile/notifications/key';
import {
	CreateTaskDto,
	DelegateTaskDto,
	DeleteManyTasksDto,
	RejectTaskDto,
	ReorderTasksDto,
	TaskEntity,
	UpdateManyTasksDto,
	UpdateTaskDto,
	mapTask,
	taskInclude,
} from './models';

@ApiTags('tasks')
@Controller('tasks')
export class TasksController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly pusherService: PusherService,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/options',
		summary: 'Опции',
		validate: { response: { schema: Type.Array(OptionsItemDto) } },
	})
	async getTasksOptions() {
		return this.prismaService.task.findOptions();
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(TaskEntity) },
			request: [
				{ name: 'entityId', type: 'query', schema: Type.Optional(idType()) },
				{
					name: 'entityType',
					type: 'query',
					schema: Type.Optional(t.Reference<TaskableEntity>('TaskableEntity')),
				},
				{
					name: 'isArchived',
					type: 'query',
					schema: Type.Optional(Type.Boolean()),
				},
				{ name: 'userId', type: 'query', schema: Type.Optional(idType()) },
			],
		},
	})
	async getTasks(
		entityId: number | undefined,
		entityType: TaskableEntity | undefined,
		isArchived: boolean | undefined,
		userId: number | undefined,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.task
			.findMany({
				include: taskInclude,
				where: {
					isArchived: isArchived ?? false,
					entities:
						entityId && entityType
							? {
									some: { [taskableToEntityIdKeyMapper[entityType]]: entityId },
								}
							: undefined,
					...(user.isAdmin
						? {}
						: {
								OR: [
									{ members: { some: { userId: userId ?? user.id } } },
									{ ownerId: userId ?? user.id },
								],
							}),
				},
			})
			.then((tasks) => tasks.map(mapTask));
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'stats',
		summary: 'Статистика',
		// validate: {
		// 	response: {
		// 		schema: CountTasksEntity,
		// 	},
		// },
	})
	async getTasksStats() {
		const stats = await this.prismaService.$queryRawTyped(getTaskStats());

		const topAssignee = await this.prismaService.$queryRawTyped(
			getTopAssignee(),
		);

		return {
			stats: stats.map((stat) => {
				const date = new Date(`${stat.month}-01`);
				const monthName = date.toLocaleString('default', { month: 'long' });

				return {
					month: monthName,
					created_tasks: Number(stat.created_tasks),
					completed_tasks: Number(stat.completed_tasks),
				};
			}),

			topAssignee,
		};
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'TaskEntity', schema: TaskEntity },
			request: [idParam()],
		},
	})
	async getTask(id: number) {
		return this.prismaService.task
			.findUniqueOrThrow({ where: { id }, include: taskInclude })
			.then(mapTask);
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id/title',
		summary: 'Получить название',
		validate: {
			response: { schema: Type.Object({ title: Type.String() }) },
			request: [idParam()],
		},
	})
	async getTaskTitle(id: number) {
		return this.prismaService.task
			.findUniqueOrThrow({ where: { id }, select: { title: true } })
			.then((task) => ({ title: task.title }));
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: 'reorder',
		summary: 'Отсортировать',
		validate: {
			response: { schema: Type.Array(TaskEntity) },
			request: [
				{ type: 'body', name: 'ReorderTasksDto', schema: ReorderTasksDto },
			],
		},
	})
	async reorderTasks(data: typeof ReorderTasksDto.static) {
		return this.prismaService.task.reorder(data);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'TaskEntity', schema: TaskEntity },
			request: [{ type: 'body', name: 'CreateTaskDto', schema: CreateTaskDto }],
		},
	})
	async createTask(
		data: typeof CreateTaskDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.create({ ...data, creatorId: user.id });
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'from-comment/:commentId',
		summary: 'Создать из комментария',
		validate: {
			response: { name: 'TaskEntity', schema: TaskEntity },
			request: [
				idParam({ name: 'commentId' }),
				{
					type: 'body',
					name: 'CreateTaskDto',
					schema: CreateTaskDto,
				},
			],
		},
	})
	async createTaskFromComment(
		commentId: number,
		data: typeof CreateTaskDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		const commentAttachments = await this.prismaService.attachment.findMany({
			where: { commentId },
			select: {
				title: true,
				objectId: true,
			},
		});
		return this.create({
			...data,
			creatorId: user.id,
			attachments: commentAttachments,
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'TaskEntity', schema: TaskEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateTaskDto', schema: UpdateTaskDto },
			],
		},
	})
	async updateTask(
		id: number,
		data: typeof UpdateTaskDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		try {
			const previousTask = await this.prismaService.task.findUniqueOrThrow({
				where: { id },
				select: { status: true },
			});
			const statusChanged = data.status && previousTask.status !== data.status;

			const updatedTask = await this.prismaService.task.update({
				where: { id },
				data: {
					...data,
					lifeCycleStatusEvents:
						data.status && previousTask.status !== data.status
							? {
									create: {
										status: data.status,
										rejectReason: data.rejectReason,
									},
								}
							: undefined,
				},
				include: taskInclude,
			});

			if (statusChanged) {
				const memberUserIds = updatedTask.members.map(
					(member) => member.userId,
				);
				const memberUserChatIds = updatedTask.members
					.map((member) => member.user.telegramChatId)
					.filter(
						(chatId): chatId is string =>
							chatId !== null && chatId !== undefined,
					);
				const allUserIds = [...memberUserIds];
				const allChatIds = [...memberUserChatIds];

				if (
					updatedTask.ownerId &&
					!memberUserIds.includes(updatedTask.ownerId)
				) {
					allUserIds.push(updatedTask.ownerId);
					if (updatedTask.owner?.telegramChatId) {
						allChatIds.push(updatedTask.owner.telegramChatId);
					}
				}
				const uniqueUserIds = [...new Set(allUserIds)];
				const uniqueChatIds = [...new Set(allChatIds)];

				if (uniqueUserIds.length > 0) {
					await this.pusherService.sendNotifications(
						uniqueUserIds,
						`Статус задачи "${updatedTask.title}" изменён`,
						`Статус задачи "${updatedTask.title}" изменён на "${taskStatusMapper[data.status as TaskStatus]}"`,
					);
				}
				if (uniqueChatIds.length > 0) {
					for (const telegramChatId of uniqueChatIds) {
						if (telegramChatId) {
							await this.notificationService.queuePushNotification(
								telegramChatId,
								data.status !== TaskStatus.Completed
									? `*Изменился статус задачи*\n\nЗадача «${updatedTask.title}» теперь в статусе ${data.status}.`
									: `*Задача завершена*\n\nЗадача «${updatedTask.title}» завершена пользователем ${user.displayName}`,
							);
						}
					}
				}
			}

			return mapTask(updatedTask);
		} catch (error) {
			console.error('Ошибка при обновлении задачи:', error);
			throw error;
		}
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/bulk/update',
		summary: 'Обновить несколько',
		validate: {
			request: [
				{
					type: 'body',
					name: 'UpdateManyTasksDto',
					schema: UpdateManyTasksDto,
				},
			],
			response: { schema: Type.Array(TaskEntity) },
		},
	})
	async updateTasks({ data, ids }: typeof UpdateManyTasksDto.static) {
		return this.prismaService
			.$transaction(async (tx) =>
				Promise.all(
					ids.map(async (id) =>
						tx.task.update({
							where: { id },
							data: {
								...data,
								lifeCycleStatusEvents: data.status
									? { create: { status: data.status } }
									: undefined,
							},
							include: taskInclude,
						}),
					),
				),
			)
			.then((tasks) => tasks.map(mapTask));
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':id',
		summary: 'Делегировать',
		validate: {
			request: [
				idParam(),
				{ type: 'body', name: 'DelegateTaskDto', schema: DelegateTaskDto },
			],
			response: { name: 'TaskEntity', schema: TaskEntity },
		},
	})
	async delegateTask(
		id: number,
		data: typeof DelegateTaskDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.task.delegate(id, data, user.id);
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':id/reject',
		summary: 'Отклонить',
		validate: {
			request: [
				idParam(),
				{ type: 'body', name: 'RejectTaskDto', schema: RejectTaskDto },
			],
			response: { name: 'TaskEntity', schema: TaskEntity },
		},
	})
	async rejectTask(id: number, data: typeof RejectTaskDto.static) {
		return this.prismaService.task.reject(id, data.rejectReason);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/tasks/:taskId/labels',
		summary: 'Список',
		validate: {
			request: [idParam({ name: 'taskId' })],
			response: { schema: t.Array(TaskLabelEntity) },
		},
	})
	async getLabelsOnTask(taskId: number) {
		return this.prismaService.taskLabel
			.findMany({
				where: { tasks: { some: { taskId } } },
			})
			.then((tasks) => tasks.map(mapTaskLabel));
	}

	@HttpEndpoint({
		method: 'PUT',
		path: '/tasks/:taskId/labels',
		summary: 'Установить метки на задаче',
		validate: {
			request: [
				idParam({ name: 'taskId' }),
				{
					type: 'body',
					name: 'ProcessTaskLabelRelationsDto',
					schema: ProcessTaskLabelRelationsDto,
				},
			],
		},
	})
	async setLabelsOnTask(
		taskId: number,
		data: typeof ProcessTaskLabelRelationsDto.static,
	) {
		return this.prismaService.$transaction(async (tx) => {
			await tx.labelOnTask.deleteMany({
				where: { taskId },
			});
			await tx.labelOnTask.createMany({
				data: data.labelIDs.map((labelId) => ({ labelId, taskId })),
			});
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:taskId/labels/:labelId',
		summary: 'Удалить метку на задаче',
		validate: {
			request: [idParam({ name: 'taskId' }), idParam({ name: 'labelId' })],
		},
	})
	async deleteLabelOnTask(taskId: number, labelId: number) {
		return this.prismaService.labelOnTask.delete({
			where: { taskId_labelId: { taskId, labelId } },
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/bulk',
		summary: 'Удалить несколько',
		validate: {
			request: [
				{
					type: 'body',
					name: 'DeleteManyTasksDto',
					schema: DeleteManyTasksDto,
				},
			],
			response: { schema: Type.Array(TaskEntity) },
		},
	})
	async deleteTasks(data: typeof DeleteManyTasksDto.static) {
		return this.prismaService
			.$transaction(async (tx) => {
				const tasksForDelete = await tx.task.findMany({
					where: { id: { in: data.ids } },
					include: taskInclude,
				});
				await tx.task.deleteMany({ where: { id: { in: data.ids } } });
				return tasksForDelete;
			})
			.then((tasks) => tasks.map((task) => mapTask(task)));
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'TaskEntity', schema: TaskEntity },
			request: [idParam()],
		},
	})
	async deleteTask(id: number) {
		return this.prismaService.task
			.delete({ where: { id }, include: taskInclude })
			.then(mapTask);
	}

	private async create({
		checklists,
		observerIds = [],
		coAssigneeIds = [],
		assigneeId,
		creatorId,
		entities,
		attachments,
		...data
	}: typeof CreateTaskDto.static & {
		creatorId: number;
	}) {
		const key = notificationKey.tasks.assigned;
		const input: Prisma.TaskCreateInput = data;
		if (checklists && checklists.length > 0) {
			input.checklists = {
				create: checklists.map((checklist) => ({
					title: checklist.title,
					items:
						checklist.items && checklist.items.length > 0
							? { create: checklist.items }
							: undefined,
				})),
			};
		}
		const members: { userId: number; role: TaskMemberRole }[] = [];
		if (observerIds.length > 0) {
			for (const observerId of observerIds) {
				members.push({ userId: observerId, role: TaskMemberRole.Observer });
			}
		}
		if (coAssigneeIds.length > 0) {
			for (const coAssigneeId of coAssigneeIds) {
				members.push({ userId: coAssigneeId, role: TaskMemberRole.CoAssignee });
			}
		}
		if (assigneeId) {
			members.push({ userId: assigneeId, role: TaskMemberRole.Assignee });
		}
		if (members.length > 0) {
			members.push({ userId: creatorId, role: TaskMemberRole.Creator });
		}

		input.members = {
			create: members,
		};

		input.entities = createMany(
			entities?.map((e) => ({
				entity: e.entityType,
				order: e.order,
				[taskableToEntityIdKeyMapper[e.entityType]]: e.entityId,
			})),
		);

		// input.attachments = createMany(
		// 	attachments?.map((attachment) => ({
		// 		...attachment,
		// 		entity: AttachmentableEntity.Task,
		// 	})),
		// );

		const task = await this.prismaService.task.create({
			data: input,
			include: taskInclude,
		});
		for (const attachment of attachments ?? []) {
			await this.prismaService.attachment.create({
				data: {
					...attachment,
					entity: AttachmentableEntity.Task,
					taskId: task.id,
				},
			});
		}
		const taskId = task.id;
		for (const member of members) {
			const { userId, role } = member;

			const creatorId = members.find(
				(m) => m.role === TaskMemberRole.Creator,
			)?.userId;
			if (!creatorId) continue;
			if (role === TaskMemberRole.Creator) continue;
			const creator = await this.prismaService.user.findUniqueOrThrow({
				where: { id: creatorId },
				select: { displayName: true },
			});

			const existingNotification =
				await this.prismaService.notification.findFirst({
					where: {
						taskId,
						userId,
						key,
					},
				});
			if (existingNotification) continue;

			await this.prismaService.notification.create({
				data: {
					userId,
					taskId,
					key,
					title: `Вы добавлены в задачу: ${task.title}`,
					content: `Вы назначены ${creator.displayName} по задаче "${task.title}". Проверьте детали и начните выполнение.`,
				},
			});
			await this.pusherService.sendNotification({
				userId,
				title: `Вы добавлены в задачу: ${task.title}`,
				body: `Вы назначены ${creator.displayName} по задаче "${task.title}". Проверьте детали и начните выполнение.`,
			});
		}
		return mapTask(task);
	}
}

const taskStatusMapper: Record<TaskStatus, string> = {
	[TaskStatus.Open]: 'Открыта',
	[TaskStatus.InProgress]: 'В процессе',
	[TaskStatus.Done]: 'На проверке',
	[TaskStatus.Completed]: 'Завершено',
};
