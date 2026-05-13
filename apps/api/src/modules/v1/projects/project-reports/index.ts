import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connect, createMany } from 'src/libs/prisma';
import { OptionsItemDto, idParam, idType } from 'src/libs/typebox';
import { PusherService } from 'src/modules/v4/pusher/pusher.service';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import { SessionUserEntitySchema } from '../../auth/sessions/entities/session-user.entity';
import {
	CreateProjectReportDto,
	ProjectReportEntity,
	UpdateProjectReportDto,
	mapProjectReport,
	projectReportInclude,
} from './models';

@ApiTags('project-reports')
@Controller()
export class ProjectReportsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly pusherService: PusherService,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-reports/options',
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
	async getProjectReportOptions(projectId?: number) {
		return this.prismaService.projectReport.findOptions({ projectId });
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-reports',
		summary: 'Список',

		validate: {
			response: {
				schema: Type.Array(ProjectReportEntity),
			},
			request: [
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(Type.Number()),
				},
				{
					type: 'query',
					name: 'isOpen',
					schema: Type.Optional(Type.Boolean()),
				},
			],
		},
	})
	async getProjectReports(projectId?: number) {
		return this.prismaService.projectReport
			.findMany({
				where: {
					OR: [
						{ projectId },
						{ projectStage: { projectId } },
						{ projectWork: { stage: { projectId } } },
					],
				},
				include: projectReportInclude,
			})
			.then((projectReports) => projectReports.map(mapProjectReport));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-reports/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ProjectReportEntity',
				schema: ProjectReportEntity,
			},
			request: [idParam()],
		},
	})
	async getProjectReport(id: number) {
		return this.prismaService.projectReport
			.findUniqueOrThrow({
				where: { id },
				include: projectReportInclude,
			})
			.then(mapProjectReport);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/reports',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectReportEntity',
				schema: ProjectReportEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectReportDto',
					schema: CreateProjectReportDto,
				},
			],
		},
	})
	async createProjectReport(
		projectId: number,
		{
			// isMaterialsNeeded,
			attachments,
			projectStageId,
			projectWorkId,
			description,
			...data
		}: typeof CreateProjectReportDto.static,
		@AuthUser() user: typeof SessionUserEntitySchema.static,
	) {
		return this.prismaService.$transaction(async (tx) => {
			// const project = await tx.project.findUniqueOrThrow({
			// 	where: { id: projectId },
			// 	include: {
			// 		members: { select: { user: { select: { id: true, role: true } } } },
			// 	},
			// });
			// const assigneeId = project.members.find((e) => e.user.role === 'Engineer')
			// 	?.user.id;
			// const supplierId = project.members.find((e) => e.user.role === 'Supplier')
			// 	?.user.id;

			// const task = await tx.task.create({
			// 	data: {
			// 		title: `Отчет по объекту: "${data.title}"`,
			// 		description: data.description,
			// 		dueDate: dayjs().add(3, 'day').toDate(),
			// TODO
			// entities: {
			// 	create: { data: {entityType: 'Project', entityId: projectId}  },
			// },
			// checklists: {
			// 	createMany: {
			// 		data: [
			// 			...(isMaterialsNeeded
			// 				? [
			// 						{
			// 							title: 'Заказать материалы',
			// 							items: {
			//                 createMany: [
			//                   { title: 'Заказ выполнен' },
			//                   { title: 'Заказ в доставке' },
			//                   { title: 'Создать заказ по переданным материалам' },
			//                 ]
			//               },
			// 						},
			// 					]
			// 				: []),
			// 			{
			// 				title: 'Отразить информацию в системе',
			// 				items: [
			// 					{
			// 						title:
			// 							'Проверить не нужны ли изменения в материалах и если да, то отразить это на странице снабжения',
			// 					},
			// 					{
			// 						title:
			// 							'Проверить не изменились ли сроки и если да, то отразить это на диаграмме ганта',
			// 					},
			// 				],
			// 			},
			// 		],
			// 	},
			// },
			// members: {
			// 	createMany: {
			// 		data: [
			// 			{
			// 				userId: assigneeId,
			// 				role: 'Assignee',
			// 			},
			// 			...[
			// 				...(isMaterialsNeeded && supplierId
			// 					? [{ userId: supplierId, role: 'CoAssignee' }]
			// 					: []),
			// 				...project.members
			// 					.filter(
			// 						(e) =>
			// 							e.user.role === 'Engineer' && e.user.id !== assigneeId,
			// 					)
			// 					.map((e) => ({ userId: e.user.id, role: 'CoAssignee' })),
			// 			],
			// 		],
			// 	},
			// },
			// attachments,
			// user.id,
			// 		owner: connect(user.id),
			// 	},
			// });
			const project = await tx.project.findUniqueOrThrow({
				where: { id: projectId },
				select: {
					title: true,
					members: {
						select: {
							user: { select: { id: true, telegramChatId: true } },
						},
					},
				},
			});

			const projectReport = await tx.projectReport.create({
				data: {
					...data,
					content: description,
					attachments: createMany(
						attachments?.map((attachment) => ({
							...attachment,
							entity: 'ProjectReport',
						})),
					),
					// needMaterials: isMaterialsNeeded,
					// task: connect(task.id),
					project: connect(projectId),
					projectStage: connect(projectStageId),
					projectWork: connect(projectWorkId),
					owner: connect(user.id),
				},
				include: projectReportInclude,
			});
			// if (attachments) {
			// TODO: media
			// await tx.file.createMany({
			// 	data: attachments.map((attachment) => ({
			// 		title: attachment.title,
			// 		objectId: attachment.objectId,
			// 		folderId: projectStageFolderId,
			// 	})),
			// });
			// }
			const userIds = project.members.map((m) => m.user.id);
			const chatIds = project.members
				.map((member) => member.user.telegramChatId)
				.filter(
					(chatId): chatId is string => chatId !== null && chatId !== undefined,
				);
			const uniqueChatIds = [...new Set(chatIds)];
			await this.pusherService.sendNotifications(
				userIds,
				'Новый отчёт создан',
				`В проекте "${project.title}" создан новый отчёт: "${projectReport.title}"`,
			);
			if (uniqueChatIds.length > 0) {
				for (const telegramChatId of uniqueChatIds) {
					if (telegramChatId) {
						await this.notificationService.queuePushNotification(
							telegramChatId,
							`*Создан новый отчет*\n\nСоздан отчет «${projectReport.title}» по проекту «${project.title}». ${process.env.CLIENT_URL}/projects/construction/${projectId}/construction/reports/${projectReport.id}`,
						);
					}
				}
			}
			return mapProjectReport(projectReport);
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-reports/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectReportEntity',
				schema: ProjectReportEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectReportDto',
					schema: UpdateProjectReportDto,
				},
			],
		},
	})
	async updateProjectReport(
		id: number,
		{ description, ...data }: typeof UpdateProjectReportDto.static,
	) {
		return this.prismaService.projectReport
			.update({
				where: { id },
				data: { ...data, content: description },
				include: projectReportInclude,
			})
			.then(mapProjectReport);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-reports/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectReportEntity',
				schema: ProjectReportEntity,
			},
			request: [idParam({ name: 'id' })],
		},
	})
	async deleteProjectReport(id: number) {
		return this.prismaService.projectReport
			.delete({
				where: { id },
				include: projectReportInclude,
			})
			.then(mapProjectReport);
	}
}
