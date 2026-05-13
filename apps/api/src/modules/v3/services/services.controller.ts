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
import {
	CreateServiceDto,
	ServiceEntity,
	ServiceEntitySchema,
	UpdateServiceDto,
} from './services.models';

@ApiTags('services')
@Controller('services')
export class ServicesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список опций
	 *
	 * @remarks Получение сервисов измерения в формате ключ-значение (value-content).
	 */
	// @Get('options')
	// async getServicesOptions(): Promise<OptionsItemEntity[]> {
	// 	return this.prismaService.service.findOptions();
	// }

	/**
	 * Список
	 *
	 * @remarks Получение списка сервисов.
	 */
	@Get()
	async getServices(): Promise<ServiceEntity[]> {
		const raw = await this.prismaService.service.findMany({
			orderBy: [{ title: 'asc' }],
		});

		const result = ServiceEntitySchema.array().parse(raw);

		return result;
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретного сервиса по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор сервиса',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getService(
		@Param('id', ParseIntPipe) id: number,
	): Promise<ServiceEntity> {
		const raw = await this.prismaService.service.findUniqueOrThrow({
			where: { id },
		});
		const result = ServiceEntitySchema.parse(raw);
		return result;
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового сервиса.
	 */
	@Post()
	async createService(@Body() data: CreateServiceDto): Promise<ServiceEntity> {
		return this.prismaService.service.create({
			data: {
				...data,
				ttl: 5,
			},
		});
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующего сервиса.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор сервиса',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateService(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateServiceDto,
	): Promise<ServiceEntity> {
		return this.prismaService.service.update({ where: { id }, data });
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление сервиса.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор сервиса',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteService(
		@Param('id', ParseIntPipe) id: number,
	): Promise<ServiceEntity> {
		return this.prismaService.service.delete({ where: { id } });
	}
}
