import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AttachmentableEntity } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import dayjs from 'dayjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { OptionsItemDto, idParam, idType } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import 'dayjs/locale/ru';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import {
	CreateWorkActDto,
	UpdateWorkActDto,
	WorkActEntity,
	mapWorkAct,
	workActInclude,
} from './models';

dayjs.locale('ru');

@ApiTags('work-acts')
@Controller()
export class WorkActsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/work-acts/options',
		summary: 'Опции',
		validate: {
			response: { schema: Type.Array(OptionsItemDto) },
			request: [
				{ type: 'query', name: 'projectId', schema: Type.Optional(idType()) },
			],
		},
	})
	async getWorkActsOptions(projectId?: number) {
		const orders = await this.prismaService.workAct.findMany({
			orderBy: { id: 'desc' },
			where: {
				projectId,
			},

			select: {
				id: true,
				date: true,
				createdAt: true,
				items: {
					select: {
						amount: true,
					},
				},
			},
		});
		return orders.map(
			(order) =>
				({
					value: order.id.toString(),
					content: `Заказ #${order.id}  ${dayjs(order.createdAt).format('YYYY-MM-DD')}`,
				}) as typeof OptionsItemDto.static,
		);
		// return orders
		// 	.map((order) => ({
		// 		...order,
		// 		resources: order.items.filter((r) => r.volume !== r.factVolume),
		// 	}))
		// 	.filter((order) => order.resources.length > 0)
		// 	.map(
		// 		(order) =>
		// 			({
		// 				value: order.id.toString(),
		// 				content: order.title,
		// 			}) as typeof OptionsItemDto.static,
		// 	);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/work-acts',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(WorkActEntity) },
			request: [
				{ name: 'projectId', type: 'query', schema: Type.Optional(idType()) },
			],
		},
	})
	async getWorkActs(projectId?: number) {
		return this.prismaService.workAct
			.findMany({ where: { projectId }, include: workActInclude })
			.then((workActs) => workActs.map(mapWorkAct));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/work-acts/:id',
		summary: 'Найти',
		validate: {
			response: { name: 'WorkActEntity', schema: WorkActEntity },
			request: [idParam()],
		},
	})
	async getWorkAct(id: number) {
		return this.prismaService.workAct
			.findUniqueOrThrow({ where: { id }, include: workActInclude })
			.then(mapWorkAct);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'work-acts',
		summary: 'Создать',
		validate: {
			response: { name: 'WorkActEntity', schema: WorkActEntity },
			request: [
				{
					type: 'body',
					schema: CreateWorkActDto,
					name: 'CreateWorkActDto',
				},
			],
		},
	})
	async createWorkAct(
		{
			items,
			planPayments,
			projectId,
			attachments,
			...data
		}: typeof CreateWorkActDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.$transaction(async (tx) => {
			// const amount = resourceRequests.reduce(
			// 	(a, b) => a.add(b.unitPrice.mul(b.volume)),
			// 	new Decimal(0),
			// );
			const workAct = await tx.workAct.create({
				data: {
					...data,
					projectId,
					ownerId: user.id,
					attachments: {
						create: attachments.map((attachment) => ({
							...attachment,
							entity: AttachmentableEntity.WorkAct,
						})),
					},
					// TODO: to be removed
					// planPayments: {
					// 	create: {
					// 		entity: PlanPaymentableEntity.workAct,
					// 		type: TransactionType.Outcome,
					// 		title: 'Оплата заказа от снабжения',
					// 		amount,
					// 		description: 'Полная оплата',
					// 		date: data.deliverUntilDate ?? dayjs().add(5, 'day').toDate(),
					// 	},
					// },
					items: { create: items },
				},
				include: workActInclude,
			});

			if (planPayments && planPayments.length > 0) {
				for (const planPayment of planPayments) {
					await tx.planPayment.create({
						data: {
							...planPayment,
							workActId: workAct.id,
							attachments: {
								create: planPayment.attachments?.map((attachment) => ({
									...attachment,
									entity: AttachmentableEntity.PlanPayment,
								})),
							},
						},
					});
				}
			}
			return mapWorkAct(workAct);
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/work-acts/:id',
		summary: 'Обновить',
		validate: {
			response: { name: 'WorkActEntity', schema: WorkActEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateWorkActDto',
					schema: UpdateWorkActDto,
				},
			],
		},
	})
	async updateWorkAct(id: number, data: typeof UpdateWorkActDto.static) {
		return this.prismaService.workAct
			.update({ where: { id }, data, include: workActInclude })
			.then(mapWorkAct);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/work-acts/:id',
		summary: 'Удалить',
		validate: {
			response: { name: 'WorkActEntity', schema: WorkActEntity },
			request: [idParam()],
		},
	})
	async deleteWorkAct(id: number) {
		return this.prismaService.workAct
			.delete({ where: { id }, include: workActInclude })
			.then(mapWorkAct);
	}
}
