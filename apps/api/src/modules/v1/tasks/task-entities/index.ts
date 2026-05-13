import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { TaskableEntity } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { ReorderTaskDto } from '../tasks/models';
import {
	AssignTasksDto,
	TaskOnEntity,
	mapTaskOnEntity,
	taskOnEntityInclude,
} from './models';

@ApiTags('tasks-entities')
@Controller()
export class TaskEntitiesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: 'tasks/:id/relations',
		summary: 'Список',
		validate: {
			request: [idParam()],
			response: { schema: Type.Array(TaskOnEntity) },
		},
	})
	async getTaskEntities(taskId?: number) {
		return this.prismaService.taskOnEntity
			.findMany({ where: { taskId }, include: taskOnEntityInclude })
			.then((tasks) => tasks.map(mapTaskOnEntity));
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/task-relations/bulk',
		summary: 'Создать несколько',
		validate: {
			response: { schema: Type.Array(TaskOnEntity) },
			request: [
				{ type: 'body', name: 'AssignTasksDto', schema: AssignTasksDto },
			],
		},
	})
	async createTasksEntity(data: typeof AssignTasksDto.static) {
		return this.prismaService.taskOnEntity.assignMany({
			entity: data.entityType,
			entityId: data.entityId,
			taskIds: data.ids,
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/tasks/:taskId/relations/:entityType/:entityId',
		summary: 'Создать',
		validate: {
			response: { name: 'TaskOnEntity', schema: TaskOnEntity },
			request: [
				idParam({ name: 'taskId' }),
				{
					name: 'entityType',
					type: 'param',
					schema: t.Reference<TaskableEntity>('TaskableEntity'),
				},
				idParam({ name: 'entityId' }),
			],
		},
	})
	async createTaskEntity(
		taskId: number,
		entity: TaskableEntity,
		entityId: number,
	) {
		return this.prismaService.taskOnEntity.assign({
			entity: entity,
			entityId: entityId,
			taskId: taskId,
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'task-relations/:entityType/:entityId/reorder',
		summary: 'Сортировать',
		validate: {
			request: [
				{
					name: 'entityType',
					type: 'param',
					schema: t.Reference<TaskableEntity>('TaskableEntity'),
				},
				idParam({ name: 'entityId' }),
				{
					type: 'body',
					name: 'ReorderTaskDto',
					schema: Type.Array(ReorderTaskDto),
				},
			],
		},
	})
	async reorderTaskEntities(
		entityType: TaskableEntity,
		entityId: number,
		data: (typeof ReorderTaskDto.static)[],
	) {
		return this.prismaService.taskOnEntity.reorder(
			{ type: entityType, id: entityId },
			data,
		);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/tasks/:taskId/relations/:entityType/:entityId',
		summary: 'Удалить',
		validate: {
			request: [
				idParam({ name: 'taskId' }),
				{
					name: 'entityType',
					type: 'param',
					schema: t.Reference<TaskableEntity>('TaskableEntity'),
				},
				idParam({ name: 'entityId' }),
			],
		},
	})
	async deleteTaskEntity(
		taskId: number,
		entity: TaskableEntity,
		entityId: number,
	) {
		return this.prismaService.taskOnEntity.unassign({
			entity,
			entityId,
			taskId,
		});
	}
}
