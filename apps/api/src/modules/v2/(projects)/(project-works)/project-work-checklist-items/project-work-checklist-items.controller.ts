import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectWorkChecklistItemDto,
	ProjectWorkChecklistItemEntity,
	ReorderProjectWorkChecklistItemDto,
	UpdateProjectWorkChecklistItemDto,
} from './project-work-checklist-items.models';

@ApiTags('project-work-checklist-items')
@Controller()
export class ProjectWorkChecklistItemsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-works/:workId/checklist-items',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ProjectWorkChecklistItemEntity) },
			request: [idParam({ name: 'workId' })],
		},
	})
	async getProjectWorkChecklistItems(workId: number) {
		return this.prismaService.projectWorkChecklistItem.findMany({
			where: { workId },
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project-works/:workId/checklist-items',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectWorkChecklistItemEntity',
				schema: ProjectWorkChecklistItemEntity,
			},
			request: [
				idParam({ name: 'workId' }),
				{
					type: 'body',
					name: 'CreateProjectWorkChecklistItemDto',
					schema: CreateProjectWorkChecklistItemDto,
				},
			],
		},
	})
	async createProjectWorkChecklistItem(
		workId: number,
		data: typeof CreateProjectWorkChecklistItemDto.static,
	) {
		return this.prismaService.projectWorkChecklistItem.create({
			data: { workId, ...data },
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-work-checklist-items/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectWorkChecklistItemEntity',
				schema: ProjectWorkChecklistItemEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectWorkChecklistItemDto',
					schema: UpdateProjectWorkChecklistItemDto,
				},
			],
		},
	})
	async updateProjectWorkChecklistItem(
		id: number,
		data: typeof UpdateProjectWorkChecklistItemDto.static,
	) {
		return this.prismaService.projectWorkChecklistItem.update({
			where: { id },
			data,
		});
	}
	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-work-checklist-items/reorder/bulk',
		summary: 'Сортировать',
		validate: {
			request: [
				{
					type: 'body',
					schema: t.Array(ReorderProjectWorkChecklistItemDto),
				},
			],
		},
	})
	async reorderProjectWorkChecklists(
		data: (typeof ReorderProjectWorkChecklistItemDto.static)[],
	) {
		return this.prismaService.$transaction(async (tx) => {
			return Promise.all(
				data.map(({ id, order }) =>
					tx.projectWorkChecklistItem.update({
						where: { id },
						data: { order },
					}),
				),
			);
		});
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-work-checklist-items/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectWorkChecklistItemEntity',
				schema: ProjectWorkChecklistItemEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectWorkChecklistItem(id: number) {
		return this.prismaService.projectWorkChecklistItem.delete({
			where: { id },
		});
	}
}
