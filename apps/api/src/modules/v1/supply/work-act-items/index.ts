import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateWorkActItemDto,
	UpdateWorkActItemDto,
	WorkActItemEntity,
	mapWorkActItem,
	workActItemInclude,
} from './models';

@ApiTags('work-act-items')
@Controller()
export class WorkActItemsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/work-acts/:id/items',
		summary: 'Список',
		validate: {
			response: { schema: Type.Array(WorkActItemEntity) },
			request: [idParam()],
		},
	})
	async getWorkActItems(id: number) {
		return this.prismaService.workActItem
			.findMany({
				where: { workActId: id },
				include: workActItemInclude,
				orderBy: { id: 'desc' },
			})
			.then((supplyOrderItems) => supplyOrderItems.map(mapWorkActItem));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/work-act-items/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'WorkActItemEntity',
				schema: WorkActItemEntity,
			},
			request: [idParam()],
		},
	})
	async getWorkActItem(id: number) {
		return this.prismaService.workActItem
			.findUniqueOrThrow({ where: { id }, include: workActItemInclude })
			.then(mapWorkActItem);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'work-acts/:id/items',
		summary: 'Создать',
		validate: {
			response: {
				name: 'WorkActItemEntity',
				schema: WorkActItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					schema: CreateWorkActItemDto,
					name: 'CreateWorkActItemDto',
				},
			],
		},
	})
	async createWorkActItem(
		id: number,
		data: typeof CreateWorkActItemDto.static,
	) {
		return this.prismaService.workActItem
			.create({
				data: { ...data, workActId: id },
				include: workActItemInclude,
			})
			.then(mapWorkActItem);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/work-act-items/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'WorkActItemEntity',
				schema: WorkActItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateWorkActItemDto',
					schema: UpdateWorkActItemDto,
				},
			],
		},
	})
	async updateWorkActItem(
		id: number,
		data: typeof UpdateWorkActItemDto.static,
	) {
		return this.prismaService.workActItem
			.update({ where: { id }, data, include: workActItemInclude })
			.then(mapWorkActItem);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/work-act-items/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'WorkActItemEntity',
				schema: WorkActItemEntity,
			},
			request: [idParam()],
		},
	})
	async deleteWorkActItem(id: number) {
		return this.prismaService.workActItem
			.delete({ where: { id }, include: workActItemInclude })
			.then(mapWorkActItem);
	}

	// async joinWorkRequests(data: typeof JoinWorkRequestsDto.static) {
	// 	return this.prismaService
	// 		.$transaction(async (tx) => {
	// 			const requests = await tx.workRequest.findMany({
	// 				where: { id: { in: data.ids } },
	// 				select: { workId: true, volume: true, unitPrice: true },
	// 			});

	// 			if (requests.length !== data.ids.length) {
	// 				throw new NotFoundException();
	// 			}

	// 			const workId = requests[0].workId;
	// 			if (requests.some((request) => request.workId !== workId)) {
	// 				throw new ConflictException(
	// 					'Все заявки должны иметь одинаковый workId',
	// 				);
	// 			}
	// 			const unitPrice = requests[0].unitPrice;
	// 			if (requests.some((request) => !request.unitPrice.equals(unitPrice))) {
	// 				throw new ConflictException(
	// 					'Все заявки должны иметь одинаковый unitPrice',
	// 				);
	// 			}

	// 			const totalVolume = requests.reduce(
	// 				(a, b) => a.add(b.volume),
	// 				new Prisma.Decimal(0),
	// 			);

	// 			const updatedRequest = await tx.workRequest.update({
	// 				where: { id: data.ids[0] },
	// 				data: { volume: totalVolume },
	// 				include: workRequestInclude,
	// 			});

	// 			const idsToDelete = data.ids.slice(1);
	// 			await tx.workRequest.deleteMany({
	// 				where: { id: { in: idsToDelete } },
	// 			});

	// 			return updatedRequest;
	// 		})
	// 		.then(mapWorkRequest);
	// }
	// async splitWorkRequest(id: number, data: typeof SplitWorkRequestDto.static) {
	// 	return this.prismaService.$transaction(async (tx) => {
	// 		const workRequest = await tx.workRequest.findUniqueOrThrow({
	// 			where: { id },
	// 			select: {
	// 				volume: true,
	// 				unitPrice: true,
	// 				isPlanned: true,
	// 				workId: true,
	// 				ownerId: true,
	// 				subcontractorId: true,
	// 			},
	// 		});

	// 		const totalPartsVolume = data.parts.reduce((a, b) => a + b, 0);
	// 		const originalVolume = Number(workRequest.volume);

	// 		if (originalVolume !== totalPartsVolume) {
	// 			throw new BadRequestException();
	// 		}

	// 		await tx.workRequest.update({
	// 			where: { id },
	// 			data: {
	// 				volume: data.parts[0],
	// 			},
	// 		});

	// 		const remainingParts = data.parts.slice(1);

	// 		await tx.workRequest.createMany({
	// 			data: remainingParts.map((partVolume) => ({
	// 				isPlanned: workRequest.isPlanned,
	// 				unitPrice: workRequest.unitPrice,
	// 				volume: partVolume,
	// 				workId: workRequest.workId,
	// 				ownerId: workRequest.ownerId,
	// 				subcontractorId: workRequest.subcontractorId,
	// 			})),
	// 		});
	// 	});
	// }
}
