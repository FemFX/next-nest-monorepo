import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateSupplierOnResourceDto,
	SupplierOnResourceEntity,
	UpdateSupplierOnResourceDto,
	mapResourceSupplier,
	supplierOnResourceInclude,
} from './resource-suppliers.models';

@ApiTags('resource-suppliers')
@Controller('resources')
export class ResourceSuppliersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:resourceId/suppliers',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(SupplierOnResourceEntity) },
			request: [idParam({ name: 'resourceId' })],
		},
	})
	async getResourceSuppliers(resourceId: number) {
		return this.prismaService.supplierOnResource
			.findMany({ where: { resourceId }, include: supplierOnResourceInclude })
			.then((resources) => resources.map(mapResourceSupplier));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:resourceId/suppliers/:supplierId',
		summary: 'Найти',
		validate: {
			response: {
				name: 'SupplierOnResourceEntity',
				schema: SupplierOnResourceEntity,
			},
			request: [
				idParam({ name: 'resourceId' }),
				idParam({ name: 'supplierId' }),
			],
		},
	})
	async getResourceSupplier(resourceId: number, supplierId: number) {
		return this.prismaService.supplierOnResource
			.findUniqueOrThrow({
				where: { resourceId_supplierId: { supplierId, resourceId } },
				include: supplierOnResourceInclude,
			})
			.then(mapResourceSupplier);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:resourceId/suppliers',
		summary: 'Создать',
		validate: {
			response: {
				name: 'SupplierOnResourceEntity',
				schema: SupplierOnResourceEntity,
			},
			request: [
				idParam({ name: 'resourceId' }),
				{
					type: 'body',
					name: 'CreateSupplierOnResourceDto',
					schema: CreateSupplierOnResourceDto,
				},
			],
		},
	})
	async createResourceSupplier(
		resourceId: number,
		data: typeof CreateSupplierOnResourceDto.static,
	) {
		return this.prismaService.supplierOnResource
			.create({
				data: { ...data, resourceId },
				include: supplierOnResourceInclude,
			})
			.then(mapResourceSupplier);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:resourceId/suppliers/:supplierId',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'SupplierOnResourceEntity',
				schema: SupplierOnResourceEntity,
			},
			request: [
				idParam({ name: 'resourceId' }),
				idParam({ name: 'supplierId' }),
				{
					type: 'body',
					name: 'UpdateSupplierOnResourceDto',
					schema: UpdateSupplierOnResourceDto,
				},
			],
		},
	})
	async updateResourceSupplier(
		resourceId: number,
		supplierId: number,
		data: typeof UpdateSupplierOnResourceDto.static,
	) {
		return this.prismaService.supplierOnResource
			.update({
				where: { resourceId_supplierId: { supplierId, resourceId } },
				data: { url: data.url, unitPrice: data.unitPrice },
				include: supplierOnResourceInclude,
			})
			.then(mapResourceSupplier);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:resourceId/suppliers/:supplierId',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'SupplierOnResourceEntity',
				schema: SupplierOnResourceEntity,
			},
			request: [
				idParam({ name: 'resourceId' }),
				idParam({ name: 'supplierId' }),
			],
		},
	})
	async deleteResourceSupplier(resourceId: number, supplierId: number) {
		return this.prismaService.supplierOnResource
			.delete({
				where: { resourceId_supplierId: { supplierId, resourceId } },
				include: supplierOnResourceInclude,
			})
			.then(mapResourceSupplier);
	}
}
