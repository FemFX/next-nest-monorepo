import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectStageChecklistItemDto,
	ProjectStageChecklistItemEntity,
	ReorderProjectStageChecklistItemDto,
	UpdateProjectStageChecklistItemDto,
} from './project-stage-checklist-items.models';

@ApiTags('project-stage-checklist-items')
@Controller()
export class ProjectStageChecklistItemsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-stages/:stageId/checklist-items',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ProjectStageChecklistItemEntity) },
			request: [idParam({ name: 'stageId' })],
		},
	})
	async getProjectStageChecklistItems(stageId: number) {
		return this.prismaService.projectStageChecklistItem.findMany({
			where: { stageId },
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project-stages/:stageId/checklist-items',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectStageChecklistItemEntity',
				schema: ProjectStageChecklistItemEntity,
			},
			request: [
				idParam({ name: 'stageId' }),
				{
					type: 'body',
					name: 'CreateProjectStageChecklistItemDto',
					schema: CreateProjectStageChecklistItemDto,
				},
			],
		},
	})
	async createProjectStageChecklistItem(
		stageId: number,
		data: typeof CreateProjectStageChecklistItemDto.static,
	) {
		return this.prismaService.projectStageChecklistItem.create({
			data: { stageId, ...data },
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-stage-checklist-items/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectStageChecklistItemEntity',
				schema: ProjectStageChecklistItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectStageChecklistItemDto',
					schema: UpdateProjectStageChecklistItemDto,
				},
			],
		},
	})
	async updateProjectStageChecklistItem(
		id: number,
		data: typeof UpdateProjectStageChecklistItemDto.static,
	) {
		return this.prismaService.projectStageChecklistItem.update({
			where: { id },
			data,
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-stage-checklist-items/reorder/bulk',
		summary: 'Сортировать',
		validate: {
			request: [
				{
					type: 'body',
					schema: t.Array(ReorderProjectStageChecklistItemDto),
				},
			],
		},
	})
	async reorderProjectStageChecklists(
		data: (typeof ReorderProjectStageChecklistItemDto.static)[],
	) {
		return this.prismaService.$transaction(async (tx) => {
			return Promise.all(
				data.map(({ id, order }) =>
					tx.projectStageChecklistItem.update({
						where: { id },
						data: { order },
					}),
				),
			);
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-stage-checklist-items/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectStageChecklistItemEntity',
				schema: ProjectStageChecklistItemEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectStageChecklistItem(id: number) {
		return this.prismaService.projectStageChecklistItem.delete({
			where: { id },
		});
	}
}
