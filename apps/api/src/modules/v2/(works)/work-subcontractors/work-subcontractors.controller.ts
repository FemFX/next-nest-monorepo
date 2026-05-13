import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateSubcontractorOnWorkDto,
	SubcontractorOnWorkEntity,
	UpdateSubcontractorOnWorkDto,
	mapWorkSubcontractor,
	subcontractorOnWorkInclude,
} from './work-subcontractors.models';

@ApiTags('work-subcontractors')
@Controller('works')
export class WorkSubcontractorsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:workId/subcontractors',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(SubcontractorOnWorkEntity) },
			request: [idParam({ name: 'workId' })],
		},
	})
	async getWorkSubcontractors(workId: number) {
		return this.prismaService.subcontractorOnWork
			.findMany({
				where: { workId },
				include: subcontractorOnWorkInclude,
			})
			.then((works) => works.map(mapWorkSubcontractor));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:workId/subcontractors/:subcontractorId',
		summary: 'Найти',
		validate: {
			response: {
				name: 'SubcontractorOnWorkEntity',
				schema: SubcontractorOnWorkEntity,
			},
			request: [
				idParam({ name: 'workId' }),
				idParam({ name: 'subcontractorId' }),
			],
		},
	})
	async getSubcontractorOnWork(workId: number, subcontractorId: number) {
		return this.prismaService.subcontractorOnWork
			.findUniqueOrThrow({
				where: { workId_subcontractorId: { workId, subcontractorId } },
				include: subcontractorOnWorkInclude,
			})
			.then(mapWorkSubcontractor);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:workId/subcontractors',
		summary: 'Создать',
		validate: {
			response: {
				name: 'SubcontractorOnWorkEntity',
				schema: SubcontractorOnWorkEntity,
			},
			request: [
				idParam({ name: 'workId' }),
				{
					type: 'body',
					name: 'CreateSubcontractorOnWorkDto',
					schema: CreateSubcontractorOnWorkDto,
				},
			],
		},
	})
	async createWorkSubcontractor(
		workId: number,
		data: typeof CreateSubcontractorOnWorkDto.static,
	) {
		return this.prismaService.subcontractorOnWork
			.create({
				data: { ...data, workId },
				include: subcontractorOnWorkInclude,
			})
			.then(mapWorkSubcontractor);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:workId/subcontractors/:subcontractorId',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'SubcontractorOnWorkEntity',
				schema: SubcontractorOnWorkEntity,
			},
			request: [
				idParam({ name: 'workId' }),
				idParam({ name: 'subcontractorId' }),
				{
					type: 'body',
					name: 'UpdateSubcontractorOnWorkDto',
					schema: UpdateSubcontractorOnWorkDto,
				},
			],
		},
	})
	async updateWorkSubcontractor(
		workId: number,
		subcontractorId: number,
		data: typeof UpdateSubcontractorOnWorkDto.static,
	) {
		return this.prismaService.subcontractorOnWork
			.update({
				where: { workId_subcontractorId: { workId, subcontractorId } },
				data,
				include: subcontractorOnWorkInclude,
			})
			.then(mapWorkSubcontractor);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:workId/subcontractors/:subcontractorId',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'SubcontractorOnWorkEntity',
				schema: SubcontractorOnWorkEntity,
			},
			request: [
				idParam({ name: 'workId' }),
				idParam({ name: 'subcontractorId' }),
			],
		},
	})
	async deleteWorkSubcontractor(workId: number, subcontractorId: number) {
		return this.prismaService.subcontractorOnWork
			.delete({
				where: { workId_subcontractorId: { workId, subcontractorId } },
				include: subcontractorOnWorkInclude,
			})
			.then(mapWorkSubcontractor);
	}
}
