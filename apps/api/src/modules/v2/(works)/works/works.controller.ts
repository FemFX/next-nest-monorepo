import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, idType, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateWorkDto,
	UpdateWorkDto,
	WorkEntity,
	WorkOptionEntity,
	mapWork,
	workInclude,
} from './works.models';

@ApiTags('works')
@Controller('works')
export class WorksController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/options',
		summary: 'Опции',
		validate: {
			response: { schema: t.Array(WorkOptionEntity) },
			request: [
				{
					type: 'query',
					name: 'excludeWithStageId',
					schema: t.Optional(idType()),
				},
			],
		},
	})
	async getWorksOptions(excludeWithStageId?: number) {
		return this.prismaService.work.findOptions({ excludeWithStageId });
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: { response: { schema: t.Array(WorkEntity) } },
	})
	async getWorks() {
		return this.prismaService.work
			.findMany({ orderBy: [{ title: 'asc' }], include: workInclude })
			.then((works) => works.map(mapWork));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'WorkEntity', schema: WorkEntity },
			request: [idParam()],
		},
	})
	async getWork(id: number) {
		return this.prismaService.work
			.findUniqueOrThrow({ where: { id }, include: workInclude })
			.then(mapWork);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'WorkEntity', schema: WorkEntity },
			request: [{ type: 'body', name: 'CreateWorkDto', schema: CreateWorkDto }],
		},
	})
	async createWork(data: typeof CreateWorkDto.static) {
		return this.prismaService.work
			.create({ data, include: workInclude })
			.then(mapWork);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'WorkEntity', schema: WorkEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateWorkDto', schema: UpdateWorkDto },
			],
		},
	})
	async updateWork(
		id: number,
		{ checklistItems, ...data }: typeof UpdateWorkDto.static,
	) {
		return this.prismaService.work
			.update({
				where: { id },
				data: {
					...data,
					checklistItems: checklistItems ? { set: checklistItems } : undefined,
				},
				include: workInclude,
			})
			.then(mapWork);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'WorkEntity', schema: WorkEntity },
			request: [idParam()],
		},
	})
	async deleteWork(id: number) {
		return this.prismaService.work
			.delete({ where: { id }, include: workInclude })
			.then(mapWork);
	}
}
