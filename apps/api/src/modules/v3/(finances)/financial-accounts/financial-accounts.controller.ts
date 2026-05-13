import { Body, Controller, Inject, ParseArrayPipe } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { FinancialAccountType } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { OptionsItemDto, idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateFinancialAccountDto,
	FinancialAccountEntity,
	UpdateFinancialAccountDto,
	financialAccountInclude,
	mapFinancialAccount,
} from './financial-accounts.models';

@ApiTags('financial-accounts')
@Controller('financial-accounts')
export class FinancialAccountsController {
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
					name: 'types',
					pipes: [new ParseArrayPipe({ optional: true })],
					schema: t.Optional(
						t.Array(
							t.Reference<FinancialAccountType>('FinancialAccountType', {
								description: 'Тип счета',
							}),
						),
					),
				},
			],
		},
	})
	async getFinancialAccountsOptions(types?: FinancialAccountType[]) {
		return this.prismaService.financialAccount.findOptions({ types });
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			request: [
				{
					type: 'query',
					name: 'type',
					schema: t.Optional(
						t.Reference<FinancialAccountType>('FinancialAccountType', {
							description: 'Тип счета',
						}),
					),
				},
			],
		},
	})
	async getFinancialAccounts(
		type?: FinancialAccountType,
	): Promise<FinancialAccountEntity[]> {
		return this.prismaService.financialAccount
			.findMany({
				where: { type },
				orderBy: [{ title: 'asc' }],
				include: financialAccountInclude,
			})
			.then((resources) => resources.map(mapFinancialAccount));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			request: [idParam()],
		},
	})
	async getFinancialAccount(id: number): Promise<FinancialAccountEntity> {
		return this.prismaService.financialAccount
			.findUniqueOrThrow({ where: { id }, include: financialAccountInclude })
			.then(mapFinancialAccount);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
	})
	async createFinancialAccount(
		@Body() data: CreateFinancialAccountDto,
	): Promise<FinancialAccountEntity> {
		return this.prismaService.financialAccount
			.create({ data, include: financialAccountInclude })
			.then(mapFinancialAccount);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			request: [idParam()],
		},
	})
	async updateFinancialAccount(
		id: number,
		@Body() data: UpdateFinancialAccountDto,
	): Promise<FinancialAccountEntity> {
		return this.prismaService.financialAccount
			.update({ where: { id }, data, include: financialAccountInclude })
			.then(mapFinancialAccount);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			request: [idParam()],
		},
	})
	async deleteFinancialAccount(id: number): Promise<FinancialAccountEntity> {
		return this.prismaService.financialAccount
			.delete({ where: { id }, include: financialAccountInclude })
			.then(mapFinancialAccount);
	}
}
