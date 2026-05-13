import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { NotificationEntity, UpdateNotificationDto } from './models';

import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';

@ApiTags('notifications')
@Controller('notifications')
export class NotificationsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(NotificationEntity),
			},
		},
	})
	async getNotifications(@AuthUser() user: SessionUserEntity) {
		return this.prismaService.notification.findMany({
			where: { userId: user.id },
			orderBy: { date: 'desc' },
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'has-unread',
		summary: 'Есть непрочитанные?',
		validate: {
			response: {
				schema: Type.Object({
					hasUnread: Type.Boolean(),
				}),
			},
		},
	})
	async hasUnreadNotifications(@AuthUser() user: SessionUserEntity) {
		return this.prismaService.notification
			.count({ where: { userId: user.id, isRead: false } })
			.then((count) => ({
				hasUnread: count > 0,
			}));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'NotificationEntity',
				schema: NotificationEntity,
			},
			request: [idParam()],
		},
	})
	async getNotification(id: number, @AuthUser() user: SessionUserEntity) {
		return this.prismaService.notification.findUniqueOrThrow({
			where: { id, userId: user.id },
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'NotificationEntity',
				schema: NotificationEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateNotificationDto',
					schema: UpdateNotificationDto,
				},
			],
		},
	})
	async updateNotification(
		id: number,
		data: typeof UpdateNotificationDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.notification.update({
			where: { id, userId: user.id },
			data,
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/archive-all',
		summary: 'Архивировать все',
		validate: {
			response: {
				schema: Type.Array(NotificationEntity),
			},
		},
	})
	async archiveAllNotifications(@AuthUser() user: SessionUserEntity) {
		return this.prismaService.notification.updateManyAndReturn({
			where: { userId: user.id },
			data: { isRead: true, isArchived: true },
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'NotificationEntity',
				schema: NotificationEntity,
			},
			request: [idParam()],
		},
	})
	async deleteNotification(id: number, @AuthUser() user: SessionUserEntity) {
		return this.prismaService.notification.delete({
			where: { id, userId: user.id },
		});
	}
}
