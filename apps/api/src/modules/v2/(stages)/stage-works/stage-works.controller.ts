import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateWorkOnStageDto,
	UpdateWorkOnStageDto,
	WorkOnStageEntity,
	mapWorkOnStage,
	workOnStageInclude,
} from './stage-works.models';

@ApiTags('stage-works')
@Controller('stages')
export class StageWorksController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:stageId/works',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(WorkOnStageEntity) },
			request: [idParam({ name: 'stageId' })],
		},
	})
	async getStageWorks(stageId: number) {
		return this.prismaService.workOnStage
			.findMany({
				where: { stageId },
				include: workOnStageInclude,
			})
			.then((resources) => resources.map(mapWorkOnStage));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:stageId/works/:workId',
		summary: 'Найти',
		validate: {
			response: { name: 'WorkOnStageEntity', schema: WorkOnStageEntity },
			request: [idParam({ name: 'stageId' }), idParam({ name: 'workId' })],
		},
	})
	async getStageWork(stageId: number, workId: number) {
		return this.prismaService.workOnStage
			.findUniqueOrThrow({
				where: { stageId_workId: { stageId, workId } },
				include: workOnStageInclude,
			})
			.then(mapWorkOnStage);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:stageId/works',
		summary: 'Создать',
		validate: {
			response: { name: 'WorkOnStageEntity', schema: WorkOnStageEntity },
			request: [
				idParam({ name: 'stageId' }),
				{
					type: 'body',
					name: 'CreateWorkOnStageDto',
					schema: CreateWorkOnStageDto,
				},
			],
		},
	})
	async createStageWork(
		stageId: number,
		data: typeof CreateWorkOnStageDto.static,
	) {
		return this.prismaService.workOnStage
			.create({ data: { ...data, stageId }, include: workOnStageInclude })
			.then(mapWorkOnStage);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:stageId/works/:workId',
		summary: 'Обновить',
		validate: {
			response: { name: 'WorkOnStageEntity', schema: WorkOnStageEntity },
			request: [
				idParam({ name: 'stageId' }),
				idParam({ name: 'workId' }),
				{
					type: 'body',
					name: 'UpdateWorkOnStageDto',
					schema: UpdateWorkOnStageDto,
				},
			],
		},
	})
	async updateStageWork(
		stageId: number,
		workId: number,
		data: typeof UpdateWorkOnStageDto.static,
	) {
		return this.prismaService.workOnStage
			.update({
				where: { stageId_workId: { stageId, workId } },
				data,
				include: workOnStageInclude,
			})
			.then(mapWorkOnStage);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:stageId/works/:workId',
		summary: 'Удалить',
		validate: {
			response: { name: 'WorkOnStageEntity', schema: WorkOnStageEntity },
			request: [idParam({ name: 'stageId' }), idParam({ name: 'workId' })],
		},
	})
	async deleteStageWork(stageId: number, workId: number) {
		return this.prismaService.workOnStage
			.delete({
				where: { stageId_workId: { stageId, workId } },
				include: workOnStageInclude,
			})
			.then(mapWorkOnStage);
	}
}
