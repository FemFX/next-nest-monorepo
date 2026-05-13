import { Inject } from '@nestjs/common';
import { TaskMemberRole } from '@prisma/client';
import dayjs from 'dayjs';
import { CustomPrismaService } from 'nestjs-prisma';
import { Command, Ctx, Hears, Help, Start, Update } from 'nestjs-telegraf';
import { Public } from 'src/modules/v1/auth/auth/decorators/public.decorator';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import { Markup } from 'telegraf';
import { AuthUser } from '../../v1/auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../v1/auth/sessions/entities/session-user.entity';
import { SessionsService } from '../../v1/auth/sessions/sessions.service';
import type { Context } from '../interfaces/context.interface';
import { CREATE_TASK_WIZARD_SCENE_ID } from './constants';

@Update()
export class TelegramBotUpdate {
	constructor(
		private readonly sessionsService: SessionsService,
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
	) {}

	@Start()
	@Public()
	async onStart(@Ctx() ctx: Context) {
		const chatId = ctx.message?.chat.id;
		if (!chatId) {
			return;
		}

		const currentUser =
			await this.sessionsService.getSessionUserByChatId(chatId);
		if (currentUser) {
			await ctx.reply(
				`Здравствуйте, ${currentUser.displayName}!`,
				Markup.keyboard([['Добавить задачу'], ['/help']])
					.resize()
					.oneTime(),
			);
			return;
		}

		// @ts-ignore
		const startParam = ctx.startPayload as string;

		if (!startParam) {
			await ctx.reply(
				'Добро пожаловать! Скопируйте токен из вашего профиля и отправьте его сюда с командой /start.',
			);
			return;
		}

		const id = Number(startParam.split(':')?.[0]);
		const token = startParam.split(':')?.[1];

		if (Number.isNaN(id) || !token) {
			await ctx.reply('Некорректные данные');
		}

		const user = await this.prismaService.client.user.findUnique({
			where: { id },
		});
		if (!user) {
			await ctx.reply('Пользователь с таким идентификатором не найден.');
			return;
		}

		if (
			user.telegramToken !== token ||
			!dayjs().isBefore(dayjs(user.telegramTokenExpiresAt))
		) {
			await ctx.reply(
				'Вы отправили некорректный токен, скопируйте токен из вашего профиля и отправьте его сюда с командой /start.',
			);
			return;
		}

		await this.prismaService.client.user.update({
			where: { id },
			data: {
				telegramChatId: chatId.toString(),
				telegramToken: null,
				telegramTokenExpiresAt: null,
			},
		});

		await ctx.reply(
			`Здравствуйте, ${user.displayName}! Ваш Telegram успешно привязан.`,
		);
	}

	@Help()
	async onHelp(@Ctx() ctx: Context): Promise<void> {
		await ctx.reply(
			'*Доступные команды:*\n\n' +
				'/start - Привязать Telegram\n' +
				'/help - Справка\n' +
				'Добавить задачу - Начать процесс добавления задачи\n',
			{ parse_mode: 'Markdown' },
		);
	}

	@Hears([
		'Добавить задачу',
		'добавить задачу',
		'Создать задачу',
		'создать задачу',
		'Новая задача',
		'новая задача',
	])
	async onTaskRequestWithButtons(@Ctx() ctx: Context): Promise<void> {
		const chatId = ctx.message?.chat.id;
		if (!chatId) {
			await ctx.reply('Не удалось определить идентификатор чата.');
			return;
		}

		await ctx.scene.enter(CREATE_TASK_WIZARD_SCENE_ID);
	}

	@Hears([
		'Мои задачи',
		'добавить задачу',
		'Создать задачу',
		'создать задачу',
		'Новая задача',
		'новая задача',
	])
	async onMyTasksRequest(
		@Ctx() ctx: Context,
		@AuthUser() user: SessionUserEntity,
	): Promise<void> {
		const chatId = ctx.message?.chat.id;
		if (!chatId) {
			await ctx.reply('Не удалось определить идентификатор чата.');
			return;
		}

		// const tasks = await this.tasksService.getMyTasks(user.id);
		// if (!tasks.length) {
		// 	await ctx.reply('У вас пока нет задач.');
		// 	return;
		// }
		// const taskList = tasks
		// 	.map(
		// 		(task, index) =>
		// 			`[${index + 1}. ${task.title}](${process.env.CLIENT_URL}/tasks/${task.id})${task.dueDate ? ` 🕒 ${dayjs(task.dueDate).format('DD-MM-YYYY HH:mm').replace(' 00:00', '')}` : ''}\n${task.description ? `${task.description}` : ''}`,
		// 	)
		// 	.join('\n\n');
		const taskList = '';

		await ctx.reply(`Ваши задачи:\n\n${taskList}`, { parse_mode: 'Markdown' });
	}

	@Command('enqueue_task')
	async enqueueTask(
		@Ctx() ctx: Context,
		@AuthUser() user: SessionUserEntity,
	): Promise<void> {
		const chatId = ctx.message?.chat.id;
		if (!chatId) {
			return;
		}

		const taskDescription = ctx.text?.replace('/enqueue_task', '').trim();
		if (!taskDescription) {
			await ctx.reply(
				'Пожалуйста, укажите описание задачи после команды /enqueue_task.',
			);
			return;
		}

		console.log(user);
		try {
			const task = await this.prismaService.client.task.create({
				data: {
					title: taskDescription,
					ownerId: user.id,
					members: {
						create: [{ userId: user.id, role: TaskMemberRole.Creator }],
					},
				},
			});

			await ctx.reply(`Задача "${task.title}" успешно добавлена!`);
		} catch (error) {
			console.log(error);
			await ctx.reply(
				'Произошла ошибка при добавлении задачи. Попробуйте снова позже.',
			);
		}
	}

	// @Hears(['задача', 'задачу'])
	// onGreetings(
	// 	@UpdateType() updateType: TelegramUpdateType,
	// 	@Sender('first_name') firstName: string,
	// ): string {
	// 	return `Hey ${firstName}`;
	// }

	// @Command('scene')
	// async onSceneCommand(@Ctx() ctx: Context): Promise<void> {
	// 	await ctx.scene.enter(HELLO_SCENE_ID);
	// }

	// @Command('wizard')
	// async onWizardCommand(@Ctx() ctx: Context): Promise<void> {
	// 	await ctx.scene.enter(WIZARD_SCENE_ID);
	// }
}
