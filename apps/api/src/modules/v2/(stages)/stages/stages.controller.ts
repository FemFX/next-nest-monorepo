import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { OptionsItemDto, idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateStageDto,
	StageEntity,
	UpdateStageDto,
	mapStage,
	stageInclude,
} from './stages.models';

@ApiTags('stages')
@Controller('stages')
export class StagesController {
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
		},
	})
	async getStagesOptions() {
		return this.prismaService.stage.findOptions();
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(StageEntity) },
		},
	})
	async getStages() {
		return this.prismaService.stage
			.findMany({ orderBy: [{ title: 'asc' }], include: stageInclude })
			.then((stages) => stages.map(mapStage));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'StageEntity', schema: StageEntity },
			request: [idParam()],
		},
	})
	async getStage(id: number) {
		return this.prismaService.stage
			.findUniqueOrThrow({ where: { id }, include: stageInclude })
			.then(mapStage);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'StageEntity', schema: StageEntity },
			request: [
				{ type: 'body', name: 'CreateStageDto', schema: CreateStageDto },
			],
		},
	})
	async createStage(data: typeof CreateStageDto.static) {
		return this.prismaService.stage
			.create({ data, include: stageInclude })
			.then(mapStage);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'StageEntity', schema: StageEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateStageDto', schema: UpdateStageDto },
			],
		},
	})
	async updateStage(
		id: number,
		{ checklistItems, ...data }: typeof UpdateStageDto.static,
	) {
		return this.prismaService.stage
			.update({
				where: { id },
				data: {
					...data,
					checklistItems: checklistItems ? { set: checklistItems } : undefined,
				},
				include: stageInclude,
			})
			.then(mapStage);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'StageEntity', schema: StageEntity },
			request: [idParam()],
		},
	})
	async deleteStage(id: number) {
		return this.prismaService.stage
			.delete({ where: { id }, include: stageInclude })
			.then(mapStage);
	}
}
