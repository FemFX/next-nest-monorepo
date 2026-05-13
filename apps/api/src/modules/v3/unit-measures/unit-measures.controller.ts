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
} from '@nestjs/common';
import { ApiParam, ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import type { EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { OptionsItemEntity } from '../../../v3/schemas/options-item';
import {
	CreateUnitMeasureDto,
	UnitMeasureEntity,
	UpdateUnitMeasureDto,
} from './unit-measures.models';

@ApiTags('unit-measures')
@Controller('unit-measures')
export class UnitMeasuresController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опций
	 *
	 * @remarks Получение единиц измерения в формате ключ-значение (value-content).
	 */
	@Get('options')
	async getUnitMeasuresOptions(): Promise<OptionsItemEntity[]> {
		return this.prismaService.unitMeasure.findOptions();
	}

	/**
	 * Список
	 *
	 * @remarks Получение списка единиц измерения.
	 */
	@Get()
	async getUnitMeasures(): Promise<UnitMeasureEntity[]> {
		return this.prismaService.unitMeasure.findMany({
			orderBy: [{ title: 'asc' }],
		});
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретной единицы измерения по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор единицы измерения',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getUnitMeasure(
		@Param('id', ParseIntPipe) id: number,
	): Promise<UnitMeasureEntity> {
		return this.prismaService.unitMeasure.findUniqueOrThrow({ where: { id } });
	}

	/**
	 * Создать
	 *
	 * @remarks Создание новой единицы измерения.
	 */
	@Post()
	async createUnitMeasure(
		@Body() data: CreateUnitMeasureDto,
	): Promise<UnitMeasureEntity> {
		return this.prismaService.unitMeasure.create({
			data: data,
		});
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующей единицы измерения.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор единицы измерения',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateUnitMeasure(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateUnitMeasureDto,
	): Promise<UnitMeasureEntity> {
		return this.prismaService.unitMeasure.update({ where: { id }, data });
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление единицы измерения.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор единицы измерения',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteUnitMeasure(
		@Param('id', ParseIntPipe) id: number,
	): Promise<UnitMeasureEntity> {
		return this.prismaService.unitMeasure.delete({ where: { id } });
	}
}
