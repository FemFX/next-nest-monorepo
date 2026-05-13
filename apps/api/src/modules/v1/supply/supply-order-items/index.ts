import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateSupplyOrderItemDto,
	SupplyOrderItemEntity,
	UpdateSupplyOrderItemDto,
	mapSupplyOrderItem,
	supplyOrderItemInclude,
} from './models';

@ApiTags('supply-order-items')
@Controller()
export class SupplyOrderItemsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-orders/:id/items',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(SupplyOrderItemEntity) },
			request: [idParam()],
		},
	})
	async getSupplyOrderItems(id: number) {
		return this.prismaService.supplyOrderItem
			.findMany({
				where: { supplyOrderId: id },
				include: supplyOrderItemInclude,
				orderBy: { id: 'desc' },
			})
			.then((supplyOrderItems) => supplyOrderItems.map(mapSupplyOrderItem));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/supply-order-items/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'SupplyOrderItemEntity',
				schema: SupplyOrderItemEntity,
			},
			request: [idParam()],
		},
	})
	async getSupplyOrderItem(id: number) {
		return this.prismaService.supplyOrderItem
			.findUniqueOrThrow({ where: { id }, include: supplyOrderItemInclude })
			.then(mapSupplyOrderItem);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'supply-orders/:id/items',
		summary: 'Создать',
		validate: {
			response: {
				name: 'SupplyOrderItemEntity',
				schema: SupplyOrderItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					schema: CreateSupplyOrderItemDto,
					name: 'CreateSupplyOrderItemDto',
				},
			],
		},
	})
	async createSupplyOrderItem(
		id: number,
		data: typeof CreateSupplyOrderItemDto.static,
	) {
		return this.prismaService.supplyOrderItem
			.create({
				data: { ...data, supplyOrderId: id },
				include: supplyOrderItemInclude,
			})
			.then(mapSupplyOrderItem);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/supply-order-items/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'SupplyOrderItemEntity',
				schema: SupplyOrderItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateSupplyOrderItemDto',
					schema: UpdateSupplyOrderItemDto,
				},
			],
		},
	})
	async updateSupplyOrderItem(
		id: number,
		data: typeof UpdateSupplyOrderItemDto.static,
	) {
		return this.prismaService.supplyOrderItem
			.update({ where: { id }, data, include: supplyOrderItemInclude })
			.then(mapSupplyOrderItem);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/supply-order-items/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'SupplyOrderItemEntity',
				schema: SupplyOrderItemEntity,
			},
			request: [idParam()],
		},
	})
	async deleteSupplyOrderItem(id: number) {
		return this.prismaService.supplyOrderItem
			.delete({ where: { id }, include: supplyOrderItemInclude })
			.then(mapSupplyOrderItem);
	}
}
