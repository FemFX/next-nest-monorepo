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
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { OptionsItemEntity } from '../../../v3/schemas/options-item';
import {
	CompanyLegalEntity,
	CreateCompanyLegalEntityDto,
	UpdateCompanyLegalEntityDto,
} from './legal-entities.models';

@ApiTags('legal-entities')
@Controller('legal-entities')
export class CompanyLegalEntitiesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опции
	 *
	 * @remarks Получение юридических лиц компании в формате ключ-значение (value-content).
	 */
	@Get('options')
	async getCompanyLegalEntityOptions(): Promise<OptionsItemEntity[]> {
		return this.prismaService.companyLegalEntity.findOptions();
	}

	/**
	 * Список
	 *
	 * @remarks Получение списка юридических лиц компании.
	 */
	@Get()
	async getCompanyLegalEntities(): Promise<CompanyLegalEntity[]> {
		return this.prismaService.companyLegalEntity.findMany();
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретное юридическое лицо компании по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор юридического лица компании',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getCompanyLegalEntity(
		@Param('id', ParseIntPipe) id: number,
	): Promise<CompanyLegalEntity> {
		return this.prismaService.companyLegalEntity.findUniqueOrThrow({
			where: { id },
		});
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового юридического лица компании.
	 */
	@Post()
	async createCompanyLegalEntity(
		@Body() data: CreateCompanyLegalEntityDto,
	): Promise<CompanyLegalEntity> {
		return this.prismaService.companyLegalEntity.create({ data });
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующего юридического лица компании.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор юридического лица компании',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateCompanyLegalEntity(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateCompanyLegalEntityDto,
	): Promise<CompanyLegalEntity> {
		return this.prismaService.companyLegalEntity.update({
			where: { id },
			data,
		});
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление юридического лица компании.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор юридического лица компании',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteCompanyLegalEntity(
		@Param('id', ParseIntPipe) id: number,
	): Promise<CompanyLegalEntity> {
		return this.prismaService.companyLegalEntity.delete({
			where: { id },
		});
	}
}
