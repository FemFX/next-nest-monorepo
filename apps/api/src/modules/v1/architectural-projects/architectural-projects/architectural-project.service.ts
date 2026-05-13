import { Inject, Injectable } from '@nestjs/common';
import { ArchitecturalProjectStatus, SystemFolderType } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { connect, connectOrDisconnect } from 'src/libs/prisma';
import { recursiveRemoveNull } from 'src/libs/recursive-remove-null';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import { AuditableArchitecturalProject } from '../../polymorphic/audit-trails/mappers/auditable-architectural-project';
import { CreateArchitecturalProjectDto } from './dto/create-architectural-project.dto';
import { ReorderArchitecturalProjectDto } from './dto/reorder-architectural-project.dto';
import { UpdateArchitecturalProjectDto } from './dto/update-architectural-project.dto';
import {
	architecturalProjectInclude,
	mapArchitecturalProject,
} from './entities/architectural-project.entity';

@Injectable()
export class ArchitecturalProjectsService {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	async findOptions({ excludeIds }: { excludeIds?: number[] }) {
		return this.prismaService.architecturalProject.findOptions({ excludeIds });
	}

	async findMany(options?: {
		status?: ArchitecturalProjectStatus;
		isArchived?: boolean;
		projectId?: number;
		excludeIds?: number[];
	}) {
		return this.prismaService.architecturalProject
			.findMany({
				where: {
					id: options?.excludeIds ? { notIn: options?.excludeIds } : undefined,
					isArchived: options?.isArchived,
					status: options?.status,
					constructionProjects: options?.projectId
						? {
								some: { constructionProjectId: options.projectId },
							}
						: undefined,
				},
				include: architecturalProjectInclude,
				orderBy: { id: 'desc' },
			})
			.then((architecturalProjects) =>
				architecturalProjects.map(mapArchitecturalProject),
			);
	}

	async findOne(id: number) {
		return this.prismaService.architecturalProject
			.findUniqueOrThrow({
				where: { id },
				include: architecturalProjectInclude,
			})
			.then(mapArchitecturalProject);
	}

	async create(
		{
			clientId,
			coverId,
			companyId,
			...data
		}: typeof CreateArchitecturalProjectDto.static,
		user: SessionUserEntity,
	) {
		const folderId = await this.prismaService.folder
			.create({
				data: {
					title: '%architecturalProject.title%',
					parent: {
						connect: { systemType: SystemFolderType.ArchitecturalProjects },
					},
				},
			})
			.then((e) => e.id);

		const architecturalProject =
			await this.prismaService.architecturalProject.create({
				data: {
					...data,
					cover: connect(coverId),
					folder: connect(folderId),
					client: connect(clientId),
					company: connect(companyId),
				},
				include: architecturalProjectInclude,
			});

		const entity = mapArchitecturalProject(architecturalProject);
		await this.prismaService.auditTrail.collect({
			entity: { type: 'ArchitecturalProject', id: entity.id },
			action: 'архитектурный проект создан',
			before: recursiveRemoveNull(new AuditableArchitecturalProject()),
			after: recursiveRemoveNull(new AuditableArchitecturalProject(entity)),
			performerId: user.id,
		});

		return entity;
	}

	async update(
		id: number,
		{
			clientId,
			coverId,
			companyId,
			...data
		}: typeof UpdateArchitecturalProjectDto.static,
		user: SessionUserEntity,
	) {
		// return this.prismaService.$transaction(async (tx) => {
		const previousVersion = await this.findOne(id);
		const statusChanged = data.status && previousVersion.status !== data.status;
		const architecturalProject =
			await this.prismaService.architecturalProject.update({
				where: { id },
				data: {
					...data,
					cover: connectOrDisconnect(coverId),
					client: connectOrDisconnect(clientId),
					company: connectOrDisconnect(companyId),
				},
				include: architecturalProjectInclude,
			});
		const entity = mapArchitecturalProject(architecturalProject);
		await this.prismaService.auditTrail.collect({
			entity: { type: 'ArchitecturalProject', id: architecturalProject.id },
			action: 'архитектурный проект обновлен',
			before: recursiveRemoveNull(
				new AuditableArchitecturalProject(previousVersion),
			),
			after: recursiveRemoveNull(new AuditableArchitecturalProject(entity)),
			performerId: user.id,
		});
		if (statusChanged) {
			const members =
				await this.prismaService.architecturalProjectMember.findMany({
					where: { architecturalProjectId: entity.id },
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
							`*Изменился статус арх. проекта*\n\nАрх. проект «${entity.title}» теперь в статусе ${data.status}. ${process.env.CLIENT_URL}/projects/architectural/${entity.id}`,
						);
					}
				}
			}
		}

		return entity;
		// });
	}

	async delete(id: number) {
		return this.prismaService.architecturalProject
			.delete({
				where: { id },
				include: architecturalProjectInclude,
			})
			.then(mapArchitecturalProject);
	}

	async reorder(data: (typeof ReorderArchitecturalProjectDto.static)[]) {
		return this.prismaService.architecturalProject
			.reorder(data)
			.then((architecturalProjects) =>
				architecturalProjects.map(mapArchitecturalProject),
			);
	}

	async unlink(architecturalProjectId: number, constructionProjectId: number) {
		return this.prismaService.architecturalProjectOnConstructionProject.delete({
			where: {
				constructionProjectId_architecturalProjectId: {
					architecturalProjectId,
					constructionProjectId,
				},
			},
		});
	}

	async link(architecturalProjectId: number, constructionProjectId: number) {
		return this.prismaService.architecturalProjectOnConstructionProject.create({
			data: {
				architecturalProjectId,
				constructionProjectId,
			},
		});
	}
}
