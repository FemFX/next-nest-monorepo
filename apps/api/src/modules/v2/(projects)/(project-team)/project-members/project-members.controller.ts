import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectMemberDto,
	ProjectMemberEntity,
	projectMemberInclude,
} from './project-members.models';

@ApiTags('project-members')
@Controller('/projects')
export class ProjectMembersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/members',
		summary: 'Список',
		validate: {
			response: {
				schema: t.Array(ProjectMemberEntity),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getProjectMembers(projectId: number) {
		return this.prismaService.projectMember.findMany({
			where: { projectId },
			include: projectMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/members/:userId',
		summary: 'Найти',
		validate: {
			response: { name: 'ProjectMemberEntity', schema: ProjectMemberEntity },
			request: [idParam({ name: 'projectId' }), idParam({ name: 'userId' })],
		},
	})
	async getProjectMember(projectId: number, userId: number) {
		return this.prismaService.projectMember.findUniqueOrThrow({
			where: { userId_projectId: { userId, projectId } },
			include: projectMemberInclude,
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:projectId/members',
		summary: 'Создать',
		validate: {
			response: { name: 'ProjectMemberEntity', schema: ProjectMemberEntity },
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectMemberDto',
					schema: CreateProjectMemberDto,
				},
			],
		},
	})
	async createProjectMember(
		projectId: number,
		data: typeof CreateProjectMemberDto.static,
	) {
		const member = await this.prismaService.projectMember.create({
			data: { ...data, projectId },
			include: projectMemberInclude,
		});
		const project = await this.prismaService.project.findUniqueOrThrow({
			where: { id: projectId },
			select: { title: true },
		});
		if (member.user.telegramChatId) {
			await this.notificationService.queuePushNotification(
				member.user.telegramChatId,
				`*Вы добавлены в проект*\n\nВас добавили в проект «${project.title}`,
			);
		}

		return member;
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:projectId/members/:userId',
		summary: 'Удалить',
		validate: {
			response: { name: 'ProjectMemberEntity', schema: ProjectMemberEntity },
			request: [idParam({ name: 'projectId' }), idParam({ name: 'userId' })],
		},
	})
	async deleteProjectMember(projectId: number, userId: number) {
		return this.prismaService.projectMember.delete({
			where: { userId_projectId: { userId, projectId } },
			include: projectMemberInclude,
		});
	}
}
