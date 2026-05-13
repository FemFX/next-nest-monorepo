import {
	Body,
	Controller,
	Delete,
	Get,
	Inject,
	Param,
	ParseIntPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	BulkUpdateCashFlowDto,
	CashFlowEntity,
	CreateCashFlowDto,
	UpdateCashFlowDto,
	cashFlowInclude,
	mapCashFlow,
} from './cash-flows.models';

@ApiTags('cash-flows')
@Controller('cash-flows')
export class CashFlowsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список
	 *
	 * @remarks Получение списка записей о ДДС.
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
		name: 'transactionId',
		required: false,
		type: Number,
		description: 'Идентификатор транзакции',
	})
	@ApiQuery({
		name: 'planPaymentId',
		required: false,
		type: Number,
		description: 'Идентификатор планового платежа',
	})
	@ApiQuery({
		name: 'projectStageId',
		required: false,
		type: Number,
		description: 'Идентификатор планового платежа',
	})
	@Get()
	async getCashFlows(
		@Query('transactionId', new ParseIntPipe({ optional: true })) transactionId:
			| number
			| undefined,
		@Query('projectId', new ParseIntPipe({ optional: true })) projectId:
			| number
			| undefined,
		@Query('architecturalProjectId', new ParseIntPipe({ optional: true }))
		architecturalProjectId: number | undefined,
		@Query('articleId', new ParseIntPipe({ optional: true })) articleId:
			| number
			| undefined,
		@Query('planPaymentId', new ParseIntPipe({ optional: true })) planPaymentId:
			| number
			| undefined,
		@Query('projectStageId', new ParseIntPipe({ optional: true }))
		projectStageId: number | undefined,
	): Promise<CashFlowEntity[]> {
		return this.prismaService.cashFlow
			.findMany({
				where: {
					transactionId,
					projectId,
					architecturalProjectId,
					articleId,
					planPaymentId,
					projectStageId,
				},
				include: cashFlowInclude,
			})
			.then((cashFlows) => cashFlows.map(mapCashFlow));
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретной записи о ДДС по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор записи о ДДС',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getCashFlow(
		@Param('id', ParseIntPipe) id: number,
	): Promise<CashFlowEntity> {
		return this.prismaService.cashFlow
			.findUniqueOrThrow({ where: { id }, include: cashFlowInclude })
			.then(mapCashFlow);
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового записи о ДДС.
	 */
	@Post()
	async createCashFlow(
		@Body() data: CreateCashFlowDto,
	): Promise<CashFlowEntity> {
		return this.prismaService.cashFlow
			.create({ data, include: cashFlowInclude })
			.then(mapCashFlow);
	}

	/**
	 * Обновить несколько
	 *
	 * @remarks Обновление существующих записей о ДДС.
	 */
	@Patch('bulk')
	async updateCashFlows(
		@Body() data: BulkUpdateCashFlowDto,
	): Promise<CashFlowEntity[]> {
		return this.prismaService.$transaction(async (prisma) => {
			await prisma.cashFlow.updateMany({
				where: { id: { in: data.ids } },
				data: data.data,
			});

			const updated = await prisma.cashFlow.findMany({
				where: { id: { in: data.ids } },
				include: cashFlowInclude,
			});

			return updated.map(mapCashFlow);
		});
	}
	/**
	 * Обновить
	 *
	 * @remarks Обновление существующей записи о ДДС.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор записи о ДДС',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateCashFlow(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateCashFlowDto,
	): Promise<CashFlowEntity> {
		return this.prismaService.cashFlow
			.update({ where: { id }, data, include: cashFlowInclude })
			.then(mapCashFlow);
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление записи о ДДС.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор записи о ДДС',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteCashFlow(
		@Param('id', ParseIntPipe) id: number,
	): Promise<CashFlowEntity> {
		return this.prismaService.cashFlow
			.delete({ where: { id }, include: cashFlowInclude })
			.then(mapCashFlow);
	}
}
