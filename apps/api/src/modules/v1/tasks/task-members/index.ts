import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TaskMemberRole } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import { notificationKey } from '../../profile/notifications/key';
import {
	CreateTaskMemberDto,
	TaskMemberEntity,
	UpdateTaskMemberDto,
	UpdateTaskMembersDto,
	taskMemberInclude,
} from './models';

@ApiTags('task-members')
@Controller('tasks')
export class TaskMembersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
		// @InjectBot() private readonly bot: Telegraf,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:taskId/members',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(TaskMemberEntity) },
			request: [idParam({ name: 'taskId' })],
		},
	})
	async getTaskMembers(taskId: number) {
		return this.prismaService.taskMember.findMany({
			where: { taskId },
			include: taskMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':taskId/members',
		summary: 'Создать',
		validate: {
			response: { name: 'TaskMemberEntity', schema: TaskMemberEntity },
			request: [
				idParam({ name: 'taskId' }),
				{
					type: 'body',
					name: 'CreateTaskMemberDto',
					schema: CreateTaskMemberDto,
				},
			],
		},
	})
	async createTaskMember(
		taskId: number,
		data: typeof CreateTaskMemberDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		const key = notificationKey.tasks.assigned;
		const taskMember = await this.prismaService.taskMember.create({
			data: { taskId, ...data },
			include: taskMemberInclude,
		});
		const task = await this.prismaService.task.findUniqueOrThrow({
			where: { id: taskId },
			select: { title: true },
		});

		await this.sendTaskNotification({ taskId, userId: data.userId, key });
		if (taskMember.user.telegramChatId) {
			await this.notificationService.queuePushNotification(
				taskMember.user.telegramChatId,
				`*Вам назначена задача*\n\nПользователь ${user.displayName} назначил вам задачу «${task.title}»`,
			);
		}

		return taskMember;
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':taskId/members/:userId',
		summary: 'Обновить',
		validate: {
			response: { name: 'TaskMemberEntity', schema: TaskMemberEntity },
			request: [
				idParam({ name: 'taskId' }),
				idParam({ name: 'userId' }),
				{
					type: 'body',
					name: 'UpdateTaskMemberDto',
					schema: UpdateTaskMemberDto,
				},
			],
		},
	})
	async updateTaskMember(
		taskId: number,
		userId: number,
		data: typeof UpdateTaskMemberDto.static,
	) {
		const key = notificationKey.tasks.assigned;
		await this.sendTaskNotification({ taskId, userId, key });

		return this.prismaService.taskMember.update({
			where: { taskId_userId: { taskId, userId } },
			data,
			include: taskMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: 'members/bulk',
		summary: 'Обновить',
		validate: {
			response: { schema: Type.Array(TaskMemberEntity) },
			request: [
				{
					type: 'body',
					name: 'UpdateTaskMembersDto',
					schema: UpdateTaskMembersDto,
				},
			],
		},
	})
	async updateTaskMembers(data: typeof UpdateTaskMembersDto.static) {
		const key = notificationKey.tasks.assigned;
		for (const taskId of data.taskIds) {
			await this.sendTaskNotification({ taskId, userId: data.userId, key });
		}
		return this.prismaService.taskMember.bulkUpdate(data);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:taskId/members/:userId',
		summary: 'Удалить',
		validate: {
			response: { name: 'TaskMemberEntity', schema: TaskMemberEntity },
			request: [idParam({ name: 'taskId' }), idParam({ name: 'userId' })],
		},
	})
	async deleteTaskMember(taskId: number, userId: number) {
		return this.prismaService.taskMember.delete({
			where: { taskId_userId: { taskId, userId } },
			include: taskMemberInclude,
		});
	}

	private async sendTaskNotification({
		key,
		taskId,
		userId,
	}: { taskId: number; userId: number; key: string }) {
		const task = await this.prismaService.task.findUniqueOrThrow({
			where: { id: taskId },
			select: { title: true, members: true },
		});

		const creatorId = task.members.find(
			(m) => m.role === TaskMemberRole.Creator,
		)?.userId;

		if (!creatorId) {
			return;
		}
		if (userId === creatorId) {
			return;
		}

		const creator = await this.prismaService.user.findUniqueOrThrow({
			where: { id: creatorId },
			select: { displayName: true },
		});
		const user = await this.prismaService.user.findUniqueOrThrow({
			where: { id: userId },
			select: { telegramChatId: true },
		});

		const existingNotification =
			await this.prismaService.notification.findFirst({
				where: {
					taskId,
					userId,
					key,
				},
			});

		if (existingNotification) {
			return;
		}

		// if (user?.telegramChatId) {
		// 	try {
		// 		await this.bot.telegram.sendMessage(
		// 			user.telegramChatId,
		// 			`Вы назначены ${creator.displayName} по задаче "${task.title}". Проверьте детали и начните выполнение.`,
		// 			{ parse_mode: 'Markdown' },
		// 		);
		// 	} catch (error) {
		// 		console.error(
		// 			`Ошибка отправки в Telegram для пользователя ${userId}:`,
		// 			error,
		// 		);
		// 	}
		// }
		await this.prismaService.notification.create({
			data: {
				userId,
				taskId,
				key,
				title: `Вы добавлены в задачу: ${task.title}`,
				content: `Вы назначены ${creator.displayName} по задаче "${task.title}". Проверьте детали и начните выполнение.`,
			},
		});
	}
}
