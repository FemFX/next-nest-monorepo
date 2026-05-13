import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { StorageObjectEntity } from './storage-objects.models';

@ApiTags('storage-objects')
@Controller('storage/objects')
export class StorageObjectsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(StorageObjectEntity) },
		},
	})
	async getStorageObjects() {
		return this.prismaService.storageObject.findMany();
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			request: [{ name: 'id', type: 'param', schema: t.String() }],
			response: { name: 'StorageObjectEntity', schema: StorageObjectEntity },
		},
	})
	async getStorageObject(id: string) {
		return this.prismaService.storageObject.findUniqueOrThrow({
			where: { id },
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			request: [{ name: 'id', type: 'param', schema: t.String() }],
			response: { name: 'StorageObjectEntity', schema: StorageObjectEntity },
		},
	})
	async deleteStorageObject(id: string) {
		return this.prismaService.storageObject.delete({ where: { id } });
	}
}
