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
import {
	CreateSupplyOrderDto,
	SupplyOrderDeliveriesCountEntity,
	SupplyOrderDeliveryEventsEntity,
	SupplyOrderEntity,
	UpdateSupplyOrderDto,
	mapSupplyOrder,
	supplyOrderInclude,
} from './models';
import 'dayjs/locale/ru';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';

dayjs.locale('ru');

@ApiTags('supply-orders')
@Controller()
export class SupplyOrdersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-orders/options',
		summary: 'Опции',
		validate: {
			response: { schema: Type.Array(OptionsItemDto) },
			request: [
				{ type: 'query', name: 'projectId', schema: Type.Optional(idType()) },
			],
		},
	})
	async getSupplyOrdersOptions(projectId?: number) {
		const orders = await this.prismaService.supplyOrder.findMany({
			orderBy: { id: 'desc' },
			where: {
				projectId,
			},
			select: {
				id: true,
				title: true,
				items: {
					select: {
						volume: true,
					},
				},
			},
		});

		return orders.map(
			(order) =>
				({
					value: order.id.toString(),
					content: order.title,
				}) as typeof OptionsItemDto.static,
		);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-orders',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(SupplyOrderEntity) },
			request: [
				{ name: 'projectId', type: 'query', schema: Type.Optional(idType()) },
			],
		},
	})
	async getSupplyOrders(projectId?: number) {
		return this.prismaService.supplyOrder
			.findMany({ where: { projectId }, include: supplyOrderInclude })
			.then((supplyOrders) => supplyOrders.map(mapSupplyOrder));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-orders/deliveries',
		summary: 'План поставок',
		validate: {
			response: { schema: Type.Array(SupplyOrderDeliveriesCountEntity) },
			request: [{ type: 'query', schema: idType(), name: 'projectId' }],
		},
	})
	async getSupplyOrderDeliveriesCount(projectId?: number) {
		const currentYear = dayjs().year();

		const startOfYear = dayjs(`${currentYear}-01-01`).startOf('day').toDate();
		const endOfYear = dayjs(`${currentYear}-12-31`).endOf('day').toDate();

		const orders = await this.prismaService.supplyOrder.findMany({
			where: {
				projectId: projectId,
				createdAt: {
					gte: startOfYear,
					lte: endOfYear,
				},
			},
			select: {
				createdAt: true,
				items: true,
			},
		});

		const monthlyData: Record<string, number> = {};

		for (const order of orders) {
			const month = dayjs(order.createdAt).format('MMM');
			const monthKey = month;

			const itemCount = order.items.length;

			if (monthlyData[monthKey]) {
				monthlyData[monthKey] += projectId ? itemCount : 1;
			} else {
				monthlyData[monthKey] = projectId ? itemCount : 1;
			}
		}

		const dataForChart = [];

		for (let month = 0; month < 12; month++) {
			const monthKey = dayjs().month(month).format('MMM');
			dataForChart.push({
				month: monthKey,
				count: monthlyData[monthKey] || 0,
			});
		}

		return dataForChart;
	}
	@HttpEndpoint({
		method: 'GET',
		path: '/supply-orders/events',
		summary: 'Даты поставок',
		validate: {
			response: { schema: Type.Array(SupplyOrderDeliveryEventsEntity) },
		},
	})
	async getSupplyOrderDeliveryEvents() {
		const orders = await this.prismaService.supplyOrder.findMany({
			where: {
				deliveryDate: {
					not: null,
				},
			},
			select: {
				deliveryDate: true,
				// createdAt: true,
				id: true,
				title: true,
				projectId: true,
				project: { select: { title: true } },
			},
		});

		return orders.map((order) => ({
			id: order.id,
			// title: `Заказ #${order.id} от ${dayjs(order.createdAt).format('YYYY-MM-DD')}`,
			title: order.title,
			date: dayjs(order.deliveryDate).format('YYYY-MM-DD'),
			projectId: order.projectId,
			projectTitle: order.project.title,
		}));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-orders/:id',
		summary: 'Найти',
		validate: {
			response: { name: 'SupplyOrderEntity', schema: SupplyOrderEntity },
			request: [idParam()],
		},
	})
	async getSupplyOrder(id: number) {
		return this.prismaService.supplyOrder
			.findUniqueOrThrow({ where: { id }, include: supplyOrderInclude })
			.then(mapSupplyOrder);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'supply-orders',
		summary: 'Создать',
		validate: {
			response: { name: 'SupplyOrderEntity', schema: SupplyOrderEntity },
			request: [
				{
					type: 'body',
					schema: CreateSupplyOrderDto,
					name: 'CreateSupplyOrderDto',
				},
			],
		},
	})
	async createSupplyOrder(
		{
			resourceRequests,
			payUntilDate,
			planPayments,
			deliveryDate,
			projectId,
			supplierId,
			...data
		}: typeof CreateSupplyOrderDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.prismaService.$transaction(async (tx) => {
			// const amount = resourceRequests.reduce(
			// 	(a, b) => a.add(b.unitPrice.mul(b.volume)),
			// 	new Decimal(0),
			// );
			const order = await tx.supplyOrder.create({
				data: {
					...data,
					projectId,
					// project: projectId ? { connect: { id: projectId } } : undefined,
					// supplier: supplierId ? { connect: { id: supplierId } } : undefined,

					// TODO: to be removed
					// planPayments: {
					// 	create: {
					// 		entity: PlanPaymentableEntity.SupplyOrder,
					// 		type: TransactionType.Outcome,
					// 		title: 'Оплата заказа от снабжения',
					// 		amount,
					// 		description: 'Полная оплата',
					// 		date: data.deliverUntilDate ?? dayjs().add(5, 'day').toDate(),
					// 	},
					// },
					items: { create: resourceRequests },
				},
				include: supplyOrderInclude,
			});
			if (planPayments && planPayments.length > 0) {
				for (const planPayment of planPayments) {
					await tx.planPayment.create({
						data: {
							...planPayment,
							supplyOrderId: order.id,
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
			return mapSupplyOrder(order);
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/supply-orders/:id',
		summary: 'Обновить',
		validate: {
			response: { name: 'SupplyOrderEntity', schema: SupplyOrderEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateSupplyOrderDto',
					schema: UpdateSupplyOrderDto,
				},
			],
		},
	})
	async updateSupplyOrder(
		id: number,
		data: typeof UpdateSupplyOrderDto.static,
	) {
		return this.prismaService.supplyOrder
			.update({ where: { id }, data, include: supplyOrderInclude })
			.then(mapSupplyOrder);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/supply-orders/:id',
		summary: 'Удалить',
		validate: {
			response: { name: 'SupplyOrderEntity', schema: SupplyOrderEntity },
			request: [idParam()],
		},
	})
	async deleteSupplyOrder(id: number) {
		return this.prismaService.supplyOrder
			.delete({ where: { id }, include: supplyOrderInclude })
			.then(mapSupplyOrder);
	}
}
