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
import {
	ConfigurationDocumentTemplateEntity,
	CreateConfigurationDocumentTemplateDto,
	UpdateConfigurationDocumentTemplateDto,
	configurationDocumentTemplateInclude,
	mapConfigurationDocumentTemplate,
} from './document-templates.models';

@ApiTags('document-templates')
@Controller('document-templates')
export class DocumentTemplatesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	/**
	 * Список
	 *
	 * @remarks Получение списка шаблонов документов.
	 */
	@Get()
	async getConfigurationDocumentTemplates(): Promise<
		ConfigurationDocumentTemplateEntity[]
	> {
		return this.prismaService.configurationDocumentTemplate
			.findMany({
				include: configurationDocumentTemplateInclude,
				orderBy: [{ title: 'asc' }],
			})
			.then((templates) => templates.map(mapConfigurationDocumentTemplate));
	}

	/**
	 * Найти
	 *
	 * @remarks Поиск конкретный шаблон документа по идентификатору.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор шаблона документа',
		required: true,
		example: 1,
	})
	@Get(':id')
	async getConfigurationDocumentTemplate(
		@Param('id', ParseIntPipe) id: number,
	): Promise<ConfigurationDocumentTemplateEntity> {
		return this.prismaService.configurationDocumentTemplate
			.findUniqueOrThrow({
				where: { id },
				include: configurationDocumentTemplateInclude,
			})
			.then(mapConfigurationDocumentTemplate);
	}

	/**
	 * Создать
	 *
	 * @remarks Создание нового шаблона документа.
	 */
	@Post()
	async createConfigurationDocumentTemplate(
		@Body() {
			file: { projectDocumentationId, ...fileToCreate },
			...data
		}: CreateConfigurationDocumentTemplateDto,
	): Promise<ConfigurationDocumentTemplateEntity> {
		const folder = await this.prismaService.folder.findUniqueOrThrow({
			where: { systemType: 'DocumentTemplates' },
			select: { id: true },
		});
		return this.prismaService.configurationDocumentTemplate
			.create({
				data: {
					...data,
					file: {
						create: {
							...fileToCreate,
							folderId: folder.id,
						},
					},
				},
				include: configurationDocumentTemplateInclude,
			})
			.then(mapConfigurationDocumentTemplate);
	}

	/**
	 * Обновить
	 *
	 * @remarks Обновление существующего шаблона документа.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор шаблона документа',
		required: true,
		example: 1,
	})
	@Patch(':id')
	async updateConfigurationDocumentTemplate(
		@Param('id', ParseIntPipe) id: number,
		@Body() data: UpdateConfigurationDocumentTemplateDto,
	): Promise<ConfigurationDocumentTemplateEntity> {
		return this.prismaService.configurationDocumentTemplate
			.update({
				where: { id },
				data,
				include: configurationDocumentTemplateInclude,
			})
			.then(mapConfigurationDocumentTemplate);
	}

	/**
	 * Удалить
	 *
	 * @remarks Удаление шаблона документа.
	 */
	@ApiParam({
		name: 'id',
		type: Number,
		description: 'Уникальный идентификатор шаблона документа',
		required: true,
		example: 1,
	})
	@Delete(':id')
	async deleteConfigurationDocumentTemplate(
		@Param('id', ParseIntPipe) id: number,
	): Promise<ConfigurationDocumentTemplateEntity> {
		return this.prismaService.configurationDocumentTemplate
			.delete({ where: { id }, include: configurationDocumentTemplateInclude })
			.then(mapConfigurationDocumentTemplate);
	}
}
