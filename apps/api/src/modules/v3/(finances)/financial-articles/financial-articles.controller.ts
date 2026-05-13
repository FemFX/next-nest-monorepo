import {
	Body,
	Controller,
	Delete,
	Get,
	Inject,
	Param,
	ParseEnumPipe,
	ParseIntPipe,
	Patch,
	Post,
	Query,
} from '@nestjs/common';
import { ApiParam, ApiQuery, ApiTags } from '@nestjs/swagger';
import { TransactionType } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { OptionsItemEntity } from '../../../../v3/schemas/options-item';
import {
	CreateFinancialArticleDto,
	FinancialArticleEntity,
	ReorderFinancialArticleDto,
	UpdateFinancialArticleDto,
} from './financial-articles.models';

@ApiTags('financial-articles')
@Controller('financial-articles')
export class FinancialArticlesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опции
	 *
	 * @remarks Получение финансовых статей в формате ключ-значение (value-content).
	 */
	@ApiQuery({
		name: 'type',
		required: false,
		enum: TransactionType,
		enumName: 'TransactionType',
		description: 'Тип финансовой операции',
	})
	@Get('options')
	async getFinancialArticlesOptions(
		@Query(
			'TransactionType',
			new ParseEnumPipe(TransactionType, { optional: true }),
		)
		type: TransactionType | undefined,
	): Promise<OptionsItemEntity[]> {
		return this.prismaService.financialArticle.findOptions({ type });
	}

	/**
	 * Список
	 *
	 * @remarks Получение финансовых статей.
	 */
	@ApiQuery({
		name: 'type',
		required: false,
		enum: TransactionType,
		enumName: 'TransactionType',
		description: 'Тип финансовой операции',
	})
	@Get()
	async getFinancialArticles(
		@Query(
			'TransactionType',
			new ParseEnumPipe(TransactionType, { optional: true }),
		)
		type: TransactionType | undefined,
	): Promise<FinancialArticleEntity[]> {
		return this.prismaService.financialArticle.findMany({
			where: { type },
		});
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретной финансовой статьи по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор финансовой статьи',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getFinancialArticle(
		@Param('id', ParseIntPipe) id: number,
	): Promise<FinancialArticleEntity> {
		return this.prismaService.financialArticle.findUniqueOrThrow({
			where: { id },
		});
	}

	/**
	 * Создать
	 *
	 * @remarks Создание новой финансовой статьи.
	 */
	@Post()
	async createFinancialArticle(
		@Body() data: CreateFinancialArticleDto,
	): Promise<FinancialArticleEntity> {
		return this.prismaService.financialArticle.create({ data });
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующей финансовой статьи.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор финансовой статьи',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateFinancialArticle(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateFinancialArticleDto,
	): Promise<FinancialArticleEntity> {
		return this.prismaService.financialArticle.update({
			where: { id },
			data,
		});
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление финансовой статьи.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор финансовой статьи',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteFinancialArticle(
		@Param('id', ParseIntPipe) id: number,
	): Promise<FinancialArticleEntity> {
		return this.prismaService.financialArticle.delete({
			where: { id },
		});
	}
	/**
	 * Сортировать
	 *
	 * @remarks Сортировка финансовых статей.
	 */
	@Patch('reorder/bulk')
	async reorderFinancialArticles(@Body() data: ReorderFinancialArticleDto[]) {
		return this.prismaService.$transaction(async (tx) => {
			return Promise.all(
				data.map(({ id, order, category, parentId }) =>
					tx.financialArticle.update({
						where: { id },
						data: { order, category, parentId },
					}),
				),
			);
		});
	}
}
