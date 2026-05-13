import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateTaskChecklistItemDto,
	TaskChecklistItemEntity,
	UpdateTaskChecklistItemDto,
	mapTaskChecklistItemEntity,
	taskChecklistItemInclude,
} from './task-checklist-items.models';

@ApiTags('task-checklist-items')
@Controller()
export class TaskChecklistItemsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'POST',
		path: '/task-checklists/:checklistId/items',
		summary: 'Создать',
		validate: {
			response: {
				name: 'TaskChecklistItemEntity',
				schema: TaskChecklistItemEntity,
			},
			request: [
				idParam({ name: 'checklistId' }),
				{
					type: 'body',
					name: 'CreateTaskChecklistItemDto',
					schema: CreateTaskChecklistItemDto,
				},
			],
		},
	})
	async createChecklistItem(
		checklistId: number,
		data: typeof CreateTaskChecklistItemDto.static,
	) {
		return this.prismaService.taskChecklistItem
			.create({
				data: { ...data, checklistId },
				include: taskChecklistItemInclude,
			})
			.then(mapTaskChecklistItemEntity);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/task-checklist-items/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'TaskChecklistItemEntity',
				schema: TaskChecklistItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateTaskChecklistItemDto',
					schema: UpdateTaskChecklistItemDto,
				},
			],
		},
	})
	async updateChecklistItem(
		id: number,
		data: typeof UpdateTaskChecklistItemDto.static,
	) {
		return this.prismaService.taskChecklistItem
			.update({ where: { id }, data, include: taskChecklistItemInclude })
			.then(mapTaskChecklistItemEntity);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/task-checklist-items/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'TaskChecklistItemEntity',
				schema: TaskChecklistItemEntity,
			},
			request: [idParam()],
		},
	})
	async deleteChecklistItem(id: number) {
		return this.prismaService.taskChecklistItem
			.delete({ where: { id }, include: taskChecklistItemInclude })
			.then(mapTaskChecklistItemEntity);
	}
}
