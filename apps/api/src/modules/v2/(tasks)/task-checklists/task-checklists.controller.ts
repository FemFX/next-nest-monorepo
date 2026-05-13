import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { createMany } from 'src/libs/prisma';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateTaskChecklistDto,
	TaskChecklistEntity,
	UpdateTaskChecklistDto,
	taskChecklistInclude,
} from './task-checklists.models';

@ApiTags('task-checklists')
@Controller()
export class TaskChecklistsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'POST',
		path: '/tasks/:id/checklists',
		summary: 'Создать',
		validate: {
			response: { name: 'TaskChecklistEntity', schema: TaskChecklistEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'CreateTaskChecklistDto',
					schema: CreateTaskChecklistDto,
				},
			],
		},
	})
	async createTaskChecklist(
		id: number,
		{ items, ...data }: typeof CreateTaskChecklistDto.static,
	) {
		return this.prismaService.taskChecklist.create({
			data: {
				taskId: id,
				...data,
				items: createMany(items),
			},
			include: taskChecklistInclude,
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/task-checklists/:id',
		summary: 'Обновить',
		validate: {
			response: { name: 'TaskChecklistEntity', schema: TaskChecklistEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateTaskChecklistDto',
					schema: UpdateTaskChecklistDto,
				},
			],
		},
	})
	async updateTaskChecklist(
		id: number,
		data: typeof UpdateTaskChecklistDto.static,
	) {
		return this.prismaService.taskChecklist.update({
			where: { id },
			data,
			include: taskChecklistInclude,
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/task-checklists/:id',
		summary: 'Удалить',
		validate: {
			response: { name: 'TaskChecklistEntity', schema: TaskChecklistEntity },
			request: [idParam()],
		},
	})
	async deleteTaskChecklist(id: number) {
		return this.prismaService.taskChecklist.delete({
			where: { id },
			include: taskChecklistInclude,
		});
	}
}
