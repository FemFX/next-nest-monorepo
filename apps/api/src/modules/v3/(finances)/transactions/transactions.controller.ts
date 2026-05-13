import {
	Body,
	Controller,
	Delete,
	Get,
	Inject,
	Param,
	ParseBoolPipe,
	ParseEnumPipe,
	ParseIntPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { FinancialAccountType, Prisma, TransactionType } from '@prisma/client';

import { Decimal } from '@prisma/client/runtime/library';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { createMany } from 'src/libs/prisma';
import type { EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { OptionsItemEntity } from '../../../../v3/schemas/options-item';
import {
	CreateTransactionDto,
	TransactionEntity,
	UpdateTransactionDto,
	mapTransaction,
	transactionInclude,
} from './transactions.models';
import { getTransactionTitle } from './utils/get-transaction-title';

@ApiTags('transactions')
@Controller('transactions')
export class TransactionsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опции
	 *
	 * @remarks Получение финансовых операций в формате ключ-значение (value-content).
	 */
	@ApiQuery({
		name: 'undistributed',
		required: false,
		type: Boolean,
		description: 'Вернуть транзакции с нераспределенными суммами?',
	})
	@ApiQuery({
		name: 'type',
		required: false,
		enum: TransactionType,
		enumName: 'TransactionType',
		description: 'Тип финансовой операции',
	})
	@Get('options')
	async getTransactionsOptions(
		@Query('undistributed', new ParseBoolPipe({ optional: true }))
		undistributed: boolean | undefined,
		@Query('type', new ParseEnumPipe(TransactionType, { optional: true })) type:
			| TransactionType
			| undefined,
	): Promise<OptionsItemEntity[]> {
		let transactions = await this.prismaService.transaction.findMany({
			where: {
				type,
			},
			include: transactionInclude,
		});

		if (undistributed) {
			transactions = transactions.filter((t) => {
				const cashFlowsTotal = t.cashFlows.reduce(
					(sum, cf) => sum.plus(cf.amount),
					new Decimal(0),
				);
				return t.amount.gt(cashFlowsTotal);
			});
		}

		return transactions.map((transaction) => ({
			value: transaction.id.toString(),
			content: getTransactionTitle(transaction),
		}));
	}

	/**
	 * Список
	 *
	 * @remarks Получение списка финансовых операций.
	 */
	@ApiQuery({
		name: 'projectId',
		required: false,
		type: Number,
		description: 'Идентификатор проекта',
	})
	@ApiQuery({
		name: 'architecturalProjectId',
		required: false,
		type: Number,
		description: 'Идентификатор архитектурного проекта',
	})
	@ApiQuery({
		name: 'articleId',
		required: false,
		type: Number,
		description: 'Идентификатор финансовой статьи',
	})
	@ApiQuery({
		name: 'planPaymentId',
		required: false,
		type: Number,
		description: 'Идентификатор планового платежа',
	})
	@ApiQuery({
		name: 'financialAccountType',
		required: false,
		enum: FinancialAccountType,
		enumName: 'FinancialAccountType',
		description: 'Тип счета',
	})
	@ApiQuery({
		name: 'financialAccountId',
		required: false,
		type: Number,
		description: 'Идентификатор финансового счета',
	})
	@ApiQuery({
		name: 'type',
		required: false,
		enum: TransactionType,
		enumName: 'TransactionType',
		description: 'Тип финансовой операции',
	})
	@Get()
	async getTransactions(
		@Query('planPaymentId', new ParseIntPipe({ optional: true })) planPaymentId:
			| number
			| undefined,
		@Query('projectId', new ParseIntPipe({ optional: true })) projectId:
			| number
			| undefined,
		@Query('architecturalProjectId', new ParseIntPipe({ optional: true }))
		architecturalProjectId: number | undefined,
		@Query('financialAccountId', new ParseIntPipe({ optional: true }))
		financialAccountId: number | undefined,
		@Query('articleId', new ParseIntPipe({ optional: true })) articleId:
			| number
			| undefined,
		@Query(
			'financialAccountType',
			new ParseEnumPipe(FinancialAccountType, { optional: true }),
		)
		financialAccountType: FinancialAccountType | undefined,
		@Query('type', new ParseEnumPipe(TransactionType, { optional: true })) type:
			| TransactionType
			| undefined,
	): Promise<TransactionEntity[]> {
		const where: Prisma.TransactionWhereInput = {};

		const cashFlowFilterFields = {
			projectId,
			architecturalProjectId,
			planPaymentId,
			articleId,
		};

		const hasCashFlowFilterFields = Object.values(cashFlowFilterFields).some(
			(v) => v !== undefined,
		);

		if (hasCashFlowFilterFields) {
			where.cashFlows = {
				some: {
					projectId,
					architecturalProjectId,
					planPaymentId,
					articleId,
				},
			};
		}

		if (financialAccountId) {
			where.OR = [
				{ fromAccountId: financialAccountId },
				{ toAccountId: financialAccountId },
			];
		} else if (financialAccountType) {
			where.OR = [
				{ fromAccount: { type: financialAccountType } },
				{ toAccount: { type: financialAccountType } },
			];
		}
		if (type) {
			where.type = type;
		}

		return this.prismaService.transaction
			.findMany({
				where,
				include: transactionInclude,
				orderBy: { date: 'desc' },
			})
			.then((transactions) => transactions.map(mapTransaction));
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретной финансовой операции по идентификатору.
	 */
	@Get(':id')
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор финансовой операции',
		required: true,
		example: 1,
	})
	async getTransaction(
		@Param('id', ParseIntPipe) id: number,
	): Promise<TransactionEntity> {
		return this.prismaService.transaction
			.findUniqueOrThrow({ where: { id }, include: transactionInclude })
			.then(mapTransaction);
	}

	/**
	 * Создать
	 *
	 * @remarks Создание новой финансовой операции.
	 */
	@Post()
	async createTransaction(
		@Body() { cashFlows, attachments, ...data }: CreateTransactionDto,
	): Promise<TransactionEntity> {
		return this.prismaService.transaction
			.create({
				data: {
					...data,
					cashFlows: createMany(cashFlows),
					attachments: createMany(
						attachments?.map((attachment) => ({
							...attachment,
							entity: 'Transaction',
						})),
					),
				},
				include: transactionInclude,
			})
			.then(mapTransaction);
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующей финансовой операции.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор финансовой операции',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateTransaction(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateTransactionDto,
	): Promise<TransactionEntity> {
		return this.prismaService.transaction
			.update({ where: { id }, data, include: transactionInclude })
			.then(mapTransaction);
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление финансовой операции.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор финансовой операции',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteTransaction(
		@Param('id', ParseIntPipe) id: number,
	): Promise<TransactionEntity> {
		return this.prismaService.transaction
			.delete({ where: { id }, include: transactionInclude })
			.then(mapTransaction);
	}
}
