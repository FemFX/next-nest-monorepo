import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { createMany } from 'src/libs/prisma';
import { OptionsItemDto, idParam, idType } from 'src/libs/typebox';
import { TelegramNotificationsService } from 'src/modules/v4/telegram-notifications/telegram-notifications.service';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import {
	CreateSupplyRequestDto,
	SupplyRequestEntity,
	UpdateSupplyRequestDto,
	mapSupplyRequest,
	supplyRequestInclude,
} from './models';

@ApiTags('supply-requests')
@Controller()
export class SupplyRequestsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly notificationService: TelegramNotificationsService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-requests/options',
		summary: 'Опции',
		validate: {
			response: { schema: Type.Array(OptionsItemDto) },
			request: [
				{ type: 'query', name: 'projectId', schema: Type.Optional(idType()) },
			],
		},
	})
	async getSupplyRequestsOptions(projectId?: number) {
		const requests = await this.prismaService.supplyRequest.findMany({
			orderBy: { id: 'desc' },
			where: {
				projectId,
			},
			select: {
				id: true,
				content: true,
			},
		});

		return requests.map(
			(request) =>
				({
					value: request.id.toString(),
					content: request.content,
				}) as typeof OptionsItemDto.static,
		);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-requests',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(SupplyRequestEntity) },
			request: [
				{ name: 'projectId', type: 'query', schema: Type.Optional(idType()) },
			],
		},
	})
	async getSupplyRequests(projectId?: number) {
		return this.prismaService.supplyRequest
			.findMany({ where: { projectId }, include: supplyRequestInclude })
			.then((supplyRequests) => supplyRequests.map(mapSupplyRequest));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-requests/:id',
		summary: 'Найти',
		validate: {
			response: { name: 'SupplyRequestEntity', schema: SupplyRequestEntity },
			request: [idParam()],
		},
	})
	async getSupplyRequest(id: number) {
		return this.prismaService.supplyRequest
			.findUniqueOrThrow({ where: { id }, include: supplyRequestInclude })
			.then(mapSupplyRequest);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'supply-requests',
		summary: 'Создать',
		validate: {
			response: { name: 'SupplyRequestEntity', schema: SupplyRequestEntity },
			request: [
				{
					type: 'body',
					schema: CreateSupplyRequestDto,
					name: 'CreateSupplyRequestDto',
				},
			],
		},
	})
	async createSupplyRequest(
		{
			deliveryDate,
			projectId,
			attachments,
			...data
		}: typeof CreateSupplyRequestDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.$transaction(async (tx) => {
			const request = await tx.supplyRequest.create({
				data: {
					...data,
					projectId,
					ownerId: user.id,
					attachments: createMany(
						attachments?.map((attachment) => ({
							title: attachment.title,
							objectId: attachment.objectId,
							entity: 'SupplyRequest',
						})),
					),
				},
				include: supplyRequestInclude,
			});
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
			const chatIds = project.members
				.map((member) => member.user.telegramChatId)
				.filter(
					(chatId): chatId is string => chatId !== null && chatId !== undefined,
				);
			const uniqueChatIds = [...new Set(chatIds)];
			if (uniqueChatIds.length > 0) {
				for (const telegramChatId of uniqueChatIds) {
					if (telegramChatId) {
						await this.notificationService.queuePushNotification(
							telegramChatId,
							`*Создана заявка на снабжение*\n\nСоздана заявка на снабжение по проекту «${project.title}». ${process.env.CLIENT_URL}/projects/construction/${projectId}/supply/supply-requests`,
						);
					}
				}
			}
			return mapSupplyRequest(request);
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/supply-requests/:id',
		summary: 'Обновить',
		validate: {
			response: { name: 'SupplyRequestEntity', schema: SupplyRequestEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateSupplyRequestDto',
					schema: UpdateSupplyRequestDto,
				},
			],
		},
	})
	async updateSupplyRequest(
		id: number,
		data: typeof UpdateSupplyRequestDto.static,
	) {
		return this.prismaService.supplyRequest
			.update({ where: { id }, data, include: supplyRequestInclude })
			.then(mapSupplyRequest);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/supply-requests/:id',
		summary: 'Удалить',
		validate: {
			response: { name: 'SupplyRequestEntity', schema: SupplyRequestEntity },
			request: [idParam()],
		},
	})
	async deleteSupplyRequest(id: number) {
		return this.prismaService.supplyRequest
			.delete({ where: { id }, include: supplyRequestInclude })
			.then(mapSupplyRequest);
	}
}
