import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CounterpartyCategory } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { OptionsItemDto, idParam, idType, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CounterpartyEntity,
	CreateCounterpartyDto,
	UpdateCounterpartyDto,
} from './counterparties.models';

@ApiTags('counterparties')
@Controller('counterparties')
export class CounterpartiesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/options',
		summary: 'Опции',
		validate: {
			response: { schema: t.Array(OptionsItemDto) },
			request: [
				{
					type: 'query',
					name: 'excludeWithResourceId',
					schema: t.Optional(idType()),
				},
				{
					type: 'query',
					name: 'excludeWithWorkId',
					schema: t.Optional(idType()),
				},
				{
					type: 'query',
					name: 'categories',
					schema: t.Optional(
						t.Array(t.Reference<CounterpartyCategory>('CounterpartyCategory')),
					),
				},
			],
		},
	})
	async getCounterpartyOptions(
		excludeWithResourceId?: number,
		excludeWithWorkId?: number,
		categories?: CounterpartyCategory[],
	) {
		return this.prismaService.counterparty.findOptions({
			excludeWithResourceId,
			excludeWithWorkId,
			categories,
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(CounterpartyEntity) },
			request: [
				{ name: 'isArchived', type: 'query', schema: t.Optional(t.Boolean()) },
			],
		},
	})
	async getCounterparties(isArchived?: boolean) {
		return this.prismaService.counterparty.findMany({
			where: { isArchived },
			orderBy: { id: 'desc' },
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'CounterpartyEntity', schema: CounterpartyEntity },
			request: [idParam()],
		},
	})
	async getCounterparty(id: number) {
		return this.prismaService.counterparty.findUniqueOrThrow({
			where: { id },
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'CounterpartyEntity', schema: CounterpartyEntity },
			request: [
				{
					type: 'body',
					name: 'CreateCounterpartyDto',
					schema: CreateCounterpartyDto,
				},
			],
		},
	})
	async createCounterparty(data: typeof CreateCounterpartyDto.static) {
		return this.prismaService.counterparty.create({
			data,
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'CounterpartyEntity', schema: CounterpartyEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateCounterpartyDto',
					schema: UpdateCounterpartyDto,
				},
			],
		},
	})
	async updateCounterparty(
		id: number,
		data: typeof UpdateCounterpartyDto.static,
	) {
		return this.prismaService.counterparty.update({ where: { id }, data });
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'CounterpartyEntity', schema: CounterpartyEntity },
			request: [idParam()],
		},
	})
	async deleteCounterparty(id: number) {
		return this.prismaService.counterparty.delete({
			where: { id },
		});
	}
}
