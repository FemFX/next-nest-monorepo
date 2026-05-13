import { Inject } from '@nestjs/common';
import { TaskMemberRole } from '@prisma/client';
import dayjs from 'dayjs';
import { CustomPrismaService } from 'nestjs-prisma';
import { Ctx, Message, On, Wizard, WizardStep } from 'nestjs-telegraf';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import type { WizardContext } from 'telegraf/scenes';
import { AuthUser } from '../../../v1/auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../../v1/auth/sessions/entities/session-user.entity';
import { CREATE_TASK_WIZARD_SCENE_ID } from '../constants';

@Wizard(CREATE_TASK_WIZARD_SCENE_ID)
export class CreateTaskWizard {
	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
	) {}

	@WizardStep(1)
	async onSceneEnter(@Ctx() ctx: WizardContext): Promise<string> {
		ctx.wizard.next();
		return 'Давайте добавим задачу! Напишите название:';
	}

	@On('text')
	@WizardStep(2)
	async onTaskTitle(
		@Ctx() ctx: WizardContext & {
			wizard: { state: { title: string; description: string; dueDate?: Date } };
		},
		@Message() msg: { text: string },
	): Promise<string> {
		ctx.wizard.state.title = msg.text;
		ctx.wizard.next();
		return 'Теперь напишите описание задачи:';
	}

	@On('text')
	@WizardStep(3)
	async onTaskDescription(
		@Ctx() ctx: WizardContext & {
			wizard: { state: { title: string; description: string; dueDate?: Date } };
		},
		@Message() msg: { text: string },
	): Promise<string> {
		ctx.wizard.state.description = msg.text;
		ctx.wizard.next();
		return 'Напишите нет, чтобы пропустить, или введите крайний срок   выполнения задачи в формате ДД-ММ-ГГГГ (например, 31-12-2024).';
	}

	@On('text')
	@WizardStep(4)
	async onTaskDueDate(
		@Ctx() ctx: WizardContext & {
			wizard: { state: { title: string; description: string; dueDate?: Date } };
		},
		@Message() msg: { text: string },
		@AuthUser() currentUser: SessionUserEntity,
	) {
		const chatId = ctx.message?.chat?.id;
		if (!chatId) {
			await ctx.scene.leave();
			return 'Ошибка! Попробуйте снова.';
		}

		const dueDate = msg.text.trim().toLowerCase();
		if (dueDate !== 'нет') {
			const parsedDate = dayjs(dueDate, 'DD-MM-YYYY', true);
			if (!parsedDate.isValid()) {
				return 'Пожалуйста, введите корректную дату в формате ДД-ММ-ГГГГ.';
			}
			ctx.wizard.state.dueDate = parsedDate.toDate();
		}

		try {
			const task = await this.prismaService.client.task.create({
				data: {
					title: ctx.wizard.state.title,
					description: ctx.wizard.state.description,
					dueDate: ctx.wizard.state.dueDate,
					ownerId: currentUser.id,
					members: {
						create: [{ userId: currentUser.id, role: TaskMemberRole.Creator }],
					},
				},
			});

			const formattedTask = `
*Задача успешно добавлена!* 🎉

*Название:* ${task.title}
*Описание:* ${task.description}
${task.dueDate ? `*Крайний срок:* ${dayjs(task.dueDate).format('DD-MM-YYYY')}` : '*Крайний срок:* Не указан'}
`;

			await ctx.reply(formattedTask, { parse_mode: 'Markdown' });
		} catch (error) {
			await ctx.reply(
				'Произошла ошибка при добавлении задачи. Попробуйте снова позже.',
			);
		}

		await ctx.scene.leave();
	}
}
