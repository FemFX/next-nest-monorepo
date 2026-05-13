import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateTaskLabelDto,
	TaskLabelEntity,
	UpdateTaskLabelDto,
	mapTaskLabel,
} from './task-labels.models';

@ApiTags('task-labels')
@Controller('task-labels')
export class TaskLabelsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(TaskLabelEntity) },
		},
	})
	async getTaskLabels() {
		return this.prismaService.taskLabel
			.findMany()
			.then((taskLabels) => taskLabels.map(mapTaskLabel));
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'TaskLabelEntity', schema: TaskLabelEntity },
			request: [
				{
					type: 'body',
					name: 'CreateTaskLabelDto',
					schema: CreateTaskLabelDto,
				},
			],
		},
	})
	async createTaskLabel(data: typeof CreateTaskLabelDto.static) {
		return this.prismaService.taskLabel.create({ data }).then(mapTaskLabel);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'TaskLabelEntity', schema: TaskLabelEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateTaskLabelDto',
					schema: UpdateTaskLabelDto,
				},
			],
		},
	})
	async updateTaskLabel(id: number, data: typeof UpdateTaskLabelDto.static) {
		return this.prismaService.taskLabel
			.update({ where: { id }, data })
			.then(mapTaskLabel);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			request: [idParam()],
			response: { name: 'TaskLabelEntity', schema: TaskLabelEntity },
		},
	})
	async deleteTaskLabel(id: number) {
		return this.prismaService.taskLabel
			.delete({ where: { id } })
			.then(mapTaskLabel);
	}
}
