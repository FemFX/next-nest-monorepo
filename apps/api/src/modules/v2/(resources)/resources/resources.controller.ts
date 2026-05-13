import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, idType, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateResourceDto,
	ResourceEntity,
	ResourceOptionEntity,
	UpdateResourceDto,
	mapResource,
	resourceInclude,
} from './resources.models';

@ApiTags('resources')
@Controller('resources')
export class ResourcesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/options',
		summary: 'Опции',
		validate: {
			response: { schema: t.Array(ResourceOptionEntity) },
			request: [
				{
					type: 'query',
					name: 'excludeWithWorkId',
					schema: t.Optional(idType()),
				},
			],
		},
	})
	async getResourcesOptions(excludeWithWorkId?: number) {
		return this.prismaService.resource.findOptions({ excludeWithWorkId });
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ResourceEntity) },
		},
	})
	async getResources() {
		return this.prismaService.resource
			.findMany({ orderBy: [{ title: 'asc' }], include: resourceInclude })
			.then((resources) => resources.map(mapResource));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'ResourceEntity', schema: ResourceEntity },
			request: [idParam()],
		},
	})
	async getResource(id: number) {
		return this.prismaService.resource
			.findUniqueOrThrow({ where: { id }, include: resourceInclude })
			.then(mapResource);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'ResourceEntity', schema: ResourceEntity },
			request: [
				{ type: 'body', name: 'CreateResourceDto', schema: CreateResourceDto },
			],
		},
	})
	async createResource(data: typeof CreateResourceDto.static) {
		return this.prismaService.resource
			.create({
				data: {
					...data,
					url: data.url || undefined,
				},
				include: resourceInclude,
			})
			.then(mapResource);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'ResourceEntity', schema: ResourceEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateResourceDto', schema: UpdateResourceDto },
			],
		},
	})
	async updateResource(id: number, data: typeof UpdateResourceDto.static) {
		return this.prismaService.resource
			.update({ where: { id }, data, include: resourceInclude })
			.then(mapResource);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'ResourceEntity', schema: ResourceEntity },
			request: [idParam()],
		},
	})
	async deleteResource(id: number) {
		return this.prismaService.resource
			.delete({ where: { id }, include: resourceInclude })
			.then(mapResource);
	}
}
