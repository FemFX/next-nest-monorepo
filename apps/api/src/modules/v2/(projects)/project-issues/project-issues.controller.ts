import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProjectIssueType } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connect, createMany } from 'src/libs/prisma';
import { idParam, t } from 'src/libs/typebox';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectIssueDto,
	ProjectIssueEntity,
	UpdateProjectIssueDto,
	mapProjectIssue,
	projectIssueInclude,
} from './project-issues.models';

@ApiTags('project-issues')
@Controller()
export class ProjectIssuesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-issues',
		summary: 'Список',
		validate: {
			response: {
				schema: t.Array(ProjectIssueEntity),
			},
			request: [
				{ type: 'query', name: 'projectId', schema: t.Optional(t.Number()) },
				{
					type: 'query',
					name: 'projectWorkId',
					schema: t.Optional(t.Number()),
				},
				{
					type: 'query',
					name: 'type',
					schema: t.Optional(t.Reference<ProjectIssueType>('ProjectIssueType')),
				},
			],
		},
	})
	async getProjectIssues(
		projectId?: number,
		projectWorkId?: number,
		type?: ProjectIssueType,
	) {
		return this.prismaService.projectIssue
			.findMany({
				where: {
					projectWorkId,
					projectWork: projectId ? { stage: { projectId } } : undefined,
					type,
				},
				include: projectIssueInclude,
			})
			.then((projectIssues) => projectIssues.map(mapProjectIssue));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-issues/:id',
		summary: 'Найти',
		validate: {
			response: { name: 'ProjectIssueEntity', schema: ProjectIssueEntity },
			request: [idParam()],
		},
	})
	async getProjectIssue(id: number) {
		return this.prismaService.projectIssue
			.findUniqueOrThrow({
				where: { id },
				include: projectIssueInclude,
			})
			.then(mapProjectIssue);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project-works/:workId/issues',
		summary: 'Создать',
		validate: {
			response: { name: 'ProjectIssueEntity', schema: ProjectIssueEntity },
			request: [
				idParam({ name: 'workId' }),
				{
					type: 'body',
					name: 'CreateProjectIssueDto',
					schema: CreateProjectIssueDto,
				},
			],
		},
	})
	async createProjectIssue(
		workId: number,
		{ attachments, ...data }: typeof CreateProjectIssueDto.static,
	) {
		const issue = await this.prismaService.projectIssue
			.create({
				data: {
					...data,
					attachments: createMany(
						attachments?.map((attachment) => ({
							...attachment,
							entity: 'ProjectIssue',
						})),
					),
					projectWork: connect(workId),
				},
				include: projectIssueInclude,
			})
			.then(mapProjectIssue);
		const projectWork = await this.prismaService.projectWork.findUniqueOrThrow({
			where: { id: workId },
			select: {
				work: { select: { title: true } },
				stage: {
					select: { projectId: true, project: { select: { title: true } } },
				},
			},
		});
		const projectId = projectWork.stage.projectId;
		const members = await this.prismaService.projectMember.findMany({
			where: { projectId },
			select: { user: true },
		});
		const memberChatIds = members
			.map((member) => member.user.telegramChatId)
			.filter(
				(chatId): chatId is string => chatId !== null && chatId !== undefined,
			);
		const uniqueChatIds = [...new Set(memberChatIds)];
		if (uniqueChatIds.length > 0) {
			for (const telegramChatId of uniqueChatIds) {
				if (telegramChatId) {
					await this.notificationService.queuePushNotification(
						telegramChatId,
						`*Добавлена проблема*\n\nНовая проблема «${issue.title}» в работе ${projectWork.work.title} проекта «${projectWork.stage.project.title}». ${process.env.CLIENT_URL}/projects/construction/${projectId}/construction/problems/${issue.id}`,
					);
				}
			}
		}
		return issue;
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-issues/:id',
		summary: 'Обновить',
		validate: {
			response: { name: 'ProjectIssueEntity', schema: ProjectIssueEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectIssueDto',
					schema: UpdateProjectIssueDto,
				},
			],
		},
	})
	async updateProjectIssue(
		id: number,
		data: typeof UpdateProjectIssueDto.static,
	) {
		const issue = await this.prismaService.projectIssue
			.update({ where: { id }, data, include: projectIssueInclude })
			.then(mapProjectIssue);
		return issue;
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-issues/:id',
		summary: 'Удалить',
		validate: {
			response: { name: 'ProjectIssueEntity', schema: ProjectIssueEntity },
			request: [idParam()],
		},
	})
	async deleteProjectIssue(id: number) {
		return this.prismaService.projectIssue
			.delete({ where: { id }, include: projectIssueInclude })
			.then(mapProjectIssue);
	}
}
