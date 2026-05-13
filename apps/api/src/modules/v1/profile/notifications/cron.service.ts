import { Inject, Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { TaskMemberRole, TaskStatus } from '@prisma/client';
import dayjs from 'dayjs';
import { CustomPrismaService } from 'nestjs-prisma';
import { ExtendedPrismaClient } from 'src/providers/prisma/prisma';
import { notificationKey } from './key';

@Injectable()
export class NotificationsCronService {
	constructor(
		@Inject('PrismaService')
		private readonly prismaService: CustomPrismaService<ExtendedPrismaClient>,
		// @InjectBot() private readonly bot: Telegraf,
	) {}

	/**
	 * Если задача в сделано + прошли сутки после дедлайна, то постановщику должно
	 * прийти уведомление "Если задача завершена, не забудьте поместить ее в раздел "Завершено"."
	 */
	@Cron(CronExpression.EVERY_DAY_AT_8AM)
	async notifyCreatorIfDeadlinePassed() {
		const oneDayAgo = dayjs().subtract(1, 'day').toDate();
		const key = notificationKey.tasks.reminder.forCreator.doneButNotCompleted;

		const tasks = await this.prismaService.client.task.findMany({
			where: {
				status: TaskStatus.Done,
				dueDate: { lte: oneDayAgo },
			},
			select: {
				id: true,
				title: true,
				ownerId: true,
				members: {
					where: {
						role: TaskMemberRole.Creator,
					},
					select: {
						userId: true,
					},
				},
			},
		});

		for (const task of tasks) {
			const userIDs = new Set(
				[task.ownerId, ...task.members.map((e) => e.userId)].filter(
					(e) => e !== null,
				),
			);

			for (const userId of userIDs) {
				const existingNotification =
					await this.prismaService.client.notification.findFirst({
						where: {
							taskId: task.id,
							userId: userId,
							key,
						},
					});
				if (existingNotification) {
					continue;
				}

				await this.prismaService.client.notification.create({
					data: {
						userId,
						taskId: task.id,
						key,
						title: 'Напоминание: Проверьте статус задачи',
						content: `Если задача "${task.title}" завершена, не забудьте изменить статус на "Завершено"`,
					},
				});
			}
		}
	}

	/**
	 * Если задача просрочена на сутки, то ответственному должно прийти уведомление
	 * "Почему задача {task.title} не была выполнена и что помешало этому процессу?"
	 */
	@Cron(CronExpression.EVERY_DAY_AT_8AM)
	async notifyAssigneeIfTaskOverdue() {
		const oneDayAgo = dayjs().subtract(1, 'day').toDate();
		const key = notificationKey.tasks.reminder.forAssignee.overdue;

		const overdueTasks = await this.prismaService.client.task.findMany({
			where: {
				status: { notIn: [TaskStatus.Completed, TaskStatus.Done] },
				dueDate: { lte: oneDayAgo },
				members: {
					some: {
						role: TaskMemberRole.Assignee,
					},
				},
			},
			select: {
				id: true,
				title: true,
				members: {
					where: {
						role: TaskMemberRole.Assignee,
					},
					select: {
						userId: true,
					},
				},
			},
		});

		for (const task of overdueTasks) {
			const userIDs = task.members.map((member) => member.userId);
			for (const userId of userIDs) {
				const existingNotification =
					await this.prismaService.client.notification.findFirst({
						where: {
							taskId: task.id,
							userId: userId,
							key,
						},
					});
				if (existingNotification) {
					continue;
				}

				await this.prismaService.client.notification.create({
					data: {
						userId,
						taskId: task.id,
						key,
						title: `Задача "${task.title}" просрочена`,
						content: `Почему задача "${task.title}" не была выполнена и что помешало этому процессу?`,
					},
				});
			}
		}
	}

	/**
	 * Этап проекта завершается: {stage.title},
	 * "description": "Этап \"{stage.title}\" проекта \"{project.title}\" завершается через 3 дня. Убедитесь, что все задачи выполнены.
	 */
	@Cron(CronExpression.EVERY_DAY_AT_8AM)
	async notifyProjectMembersAboutStageCompletion() {
		const threeDaysLater = dayjs().add(3, 'day').toDate();
		const key = notificationKey.projects.reminder.stageCompletion;

		const stages = await this.prismaService.client.projectStage.findMany({
			include: {
				stage: { select: { title: true } },
				works: {
					select: {
						completedAt: true,
					},
					orderBy: {
						completedAt: 'desc',
					},
					take: 1,
				},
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
			},
		});

		for (const stage of stages) {
			const dueDate =
				stage.works.length > 0 ? stage.works[0].completedAt : null;

			if (dueDate && dueDate <= threeDaysLater) {
				const userIDs = stage.project.members
					// .filter((member) => member.user.role !== Role.Client)
					.map((member) => member.user.id);

				for (const userId of userIDs) {
					const existingNotification =
						await this.prismaService.client.notification.findFirst({
							where: {
								projectId: stage.projectId,
								userId: userId,
								key,
							},
						});
					if (existingNotification) {
						continue;
					}

					await this.prismaService.client.notification.create({
						data: {
							userId,
							projectId: stage.projectId,
							key,
							title: `Этап проекта завершается: ${stage.stage.title}`,
							content: `Этап "${stage.stage.title}" проекта "${stage.project.title}" завершается через 3 дня. Убедитесь, что все задачи выполнены.`,
						},
					});
				}
			}
		}
	}
}
