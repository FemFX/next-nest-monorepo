import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateResourceOnWorkDto,
	ResourceOnWorkEntity,
	UpdateResourceOnWorkDto,
	mapResourceOnWork,
	resourceOnWorkInclude,
} from './work-resources.models';

@ApiTags('work-resources')
@Controller('works')
export class WorkResourcesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:workId/resources',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ResourceOnWorkEntity) },
			request: [idParam({ name: 'workId' })],
		},
	})
	async getWorkResources(workId: number) {
		return this.prismaService.resourceOnWork
			.findMany({ where: { workId }, include: resourceOnWorkInclude })
			.then((resources) => resources.map(mapResourceOnWork));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:workId/resources/:resourceId',
		summary: 'Найти',
		validate: {
			response: { name: 'ResourceOnWorkEntity', schema: ResourceOnWorkEntity },
			request: [idParam({ name: 'workId' }), idParam({ name: 'resourceId' })],
		},
	})
	async getWorkResource(workId: number, resourceId: number) {
		return this.prismaService.resourceOnWork
			.findUniqueOrThrow({
				where: { workId_resourceId: { workId, resourceId } },
				include: resourceOnWorkInclude,
			})
			.then(mapResourceOnWork);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:workId/resources',
		summary: 'Создать',
		validate: {
			response: { name: 'ResourceOnWorkEntity', schema: ResourceOnWorkEntity },
			request: [
				idParam({ name: 'workId' }),
				{
					type: 'body',
					name: 'CreateResourceOnWorkDto',
					schema: CreateResourceOnWorkDto,
				},
			],
		},
	})
	async createWorkResource(
		workId: number,
		data: typeof CreateResourceOnWorkDto.static,
	) {
		return this.prismaService.resourceOnWork
			.create({ data: { ...data, workId }, include: resourceOnWorkInclude })
			.then(mapResourceOnWork);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:workId/resources/:resourceId',
		summary: 'Обновить',
		validate: {
			response: { name: 'ResourceOnWorkEntity', schema: ResourceOnWorkEntity },
			request: [
				idParam({ name: 'workId' }),
				idParam({ name: 'resourceId' }),
				{
					type: 'body',
					name: 'UpdateResourceOnWorkDto',
					schema: UpdateResourceOnWorkDto,
				},
			],
		},
	})
	async updateWorkResource(
		workId: number,
		resourceId: number,
		data: typeof UpdateResourceOnWorkDto.static,
	) {
		return this.prismaService.resourceOnWork
			.update({
				where: { workId_resourceId: { workId, resourceId } },
				data,
				include: resourceOnWorkInclude,
			})
			.then(mapResourceOnWork);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:workId/resources/:resourceId',
		summary: 'Удалить',
		validate: {
			response: { name: 'ResourceOnWorkEntity', schema: ResourceOnWorkEntity },
			request: [idParam({ name: 'workId' }), idParam({ name: 'resourceId' })],
		},
	})
	async deleteWorkResource(workId: number, resourceId: number) {
		return this.prismaService.resourceOnWork
			.delete({
				where: { workId_resourceId: { workId, resourceId } },
				include: resourceOnWorkInclude,
			})
			.then(mapResourceOnWork);
	}
}
