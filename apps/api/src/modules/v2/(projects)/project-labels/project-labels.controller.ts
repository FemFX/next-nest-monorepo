import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectLabelDto,
	ProjectLabelEntity,
	UpdateProjectLabelDto,
	mapProjectLabel,
} from './project-labels.models';

@ApiTags('project-labels')
@Controller('project-labels')
export class ProjectLabelsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ProjectLabelEntity) },
		},
	})
	async getProjectLabels() {
		return this.prismaService.projectLabel
			.findMany()
			.then((projectLabels) => projectLabels.map(mapProjectLabel));
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'ProjectLabelEntity', schema: ProjectLabelEntity },
			request: [
				{
					type: 'body',
					name: 'CreateProjectLabelDto',
					schema: CreateProjectLabelDto,
				},
			],
		},
	})
	async createProjectLabel(data: typeof CreateProjectLabelDto.static) {
		return this.prismaService.projectLabel
			.create({ data })
			.then(mapProjectLabel);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'ProjectLabelEntity', schema: ProjectLabelEntity },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectLabelDto',
					schema: UpdateProjectLabelDto,
				},
			],
		},
	})
	async updateProjectLabel(
		id: number,
		data: typeof UpdateProjectLabelDto.static,
	) {
		return this.prismaService.projectLabel
			.update({ where: { id }, data })
			.then(mapProjectLabel);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			request: [idParam()],
			response: { name: 'ProjectLabelEntity', schema: ProjectLabelEntity },
		},
	})
	async deleteProjectLabel(id: number) {
		return this.prismaService.projectLabel
			.delete({ where: { id } })
			.then(mapProjectLabel);
	}
}
