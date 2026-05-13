import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ArchitecturalProjectStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { OptionsItemDto, idParam, idType, t } from 'src/libs/typebox';
import { FileEntity } from 'src/modules/v2/(storage)/files/files.models';
import type { EnhancedPrismaClient } from '../../../../providers/prisma/prisma';
import {
	ProcessProjectLabelRelationsDto,
	ProjectLabelEntity,
	mapProjectLabel,
} from '../../../v2/(projects)/project-labels/project-labels.models';
import { DocumentTemplatesService } from '../../../v3/document-templates/document-templates.service';
import { AuthUser } from '../../auth/auth/decorators/user.decorator';
import type { SessionUserEntity } from '../../auth/sessions/entities/session-user.entity';
import { ArchitecturalProjectsService } from './architectural-project.service';
import { CreateArchitecturalProjectDto } from './dto/create-architectural-project.dto';
import {
	LinkArchitecturalProject,
	UnLinkArchitecturalProject,
} from './dto/link-architectural-project.dto';
import { ReorderArchitecturalProjectDto } from './dto/reorder-architectural-project.dto';
import { UpdateArchitecturalProjectDto } from './dto/update-architectural-project.dto';
import { ArchitecturalProjectEntity } from './entities/architectural-project.entity';

@ApiTags('architectural-projects')
@Controller('architectural-projects')
export class ArchitecturalProjectController {
	constructor(
		private readonly documentsService: DocumentTemplatesService,
		private readonly architecturalProjectsService: ArchitecturalProjectsService,
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		summary: 'Опции',
		path: '/options',
		validate: {
			response: Type.Array(OptionsItemDto),
			request: [
				{
					type: 'query',
					name: 'excludeIds',
					schema: t.Optional(
						t.Array(
							idType({
								description: 'Исключить проекты с указанными идентификаторами',
							}),
							{
								uniqueItems: true,
								description: 'Массив идентификаторов проектов для исключения',
							},
						),
					),
				},
			],
		},
	})
	async getArchitecturalProjectOptions(excludeIds?: number[]) {
		return this.architecturalProjectsService.findOptions({
			excludeIds,
		});
	}

	@HttpEndpoint({
		method: 'GET',
		summary: 'Список',
		path: '',
		validate: {
			request: [
				{
					type: 'query',
					name: 'isArchived',
					schema: Type.Optional(Type.Boolean()),
				},
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(
						Type.Number({
							title: 'Уникальный идентификатор',
							description: 'Уникальный идентификатор',
							minimum: 1,
							examples: [1, 2, 3],
						}),
					),
				},
				{
					type: 'query',
					name: 'excludeIds',
					schema: t.Optional(
						t.Array(
							idType({
								description: 'Исключить проекты с указанными идентификаторами',
							}),
							{
								uniqueItems: true,
								description: 'Массив идентификаторов проектов для исключения',
							},
						),
					),
				},
				{
					type: 'query',
					name: 'status',
					schema: Type.Optional(
						t.Reference<ArchitecturalProjectStatus>(
							'ArchitecturalProjectStatus',
						),
					),
				},
			],
			response: Type.Array(ArchitecturalProjectEntity),
		},
	})
	async getArchitecturalProjects(
		isArchived?: boolean,
		projectId?: number,
		excludeIds?: number[],
		status?: ArchitecturalProjectStatus,
	) {
		return this.architecturalProjectsService.findMany({
			isArchived,
			projectId,
			excludeIds,
			status,
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			request: [idParam()],
			response: {
				name: 'ArchitecturalProjectEntity',
				schema: ArchitecturalProjectEntity,
			},
		},
	})
	async getArchitecturalProject(id: number) {
		return this.architecturalProjectsService.findOne(id);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			request: [
				{
					type: 'body',
					name: 'CreateArchitecturalProjectDto',
					schema: CreateArchitecturalProjectDto,
				},
			],
			response: {
				name: 'ArchitecturalProjectEntity',
				schema: ArchitecturalProjectEntity,
			},
		},
	})
	async createArchitecturalProject(
		data: typeof CreateArchitecturalProjectDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.architecturalProjectsService.create(data, user);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/reorder',
		summary: 'Изменить порядок',
		validate: {
			request: [
				{
					type: 'body',
					schema: Type.Array(ReorderArchitecturalProjectDto),
				},
			],
			response: Type.Array(ArchitecturalProjectEntity),
		},
	})
	async reorderArchitecturalProjects(
		data: (typeof ReorderArchitecturalProjectDto.static)[],
	) {
		return this.architecturalProjectsService.reorder(data);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateArchitecturalProjectDto',
					schema: UpdateArchitecturalProjectDto,
				},
			],
			response: {
				name: 'ArchitecturalProjectEntity',
				schema: ArchitecturalProjectEntity,
			},
		},
	})
	async updateArchitecturalProject(
		id: number,
		data: typeof UpdateArchitecturalProjectDto.static,
		@AuthUser() user: SessionUserEntity,
	) {
		return this.architecturalProjectsService.update(id, data, user);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			request: [idParam()],
			response: {
				name: 'ArchitecturalProjectEntity',
				schema: ArchitecturalProjectEntity,
			},
		},
	})
	async deleteArchitecturalProject(id: number) {
		return this.architecturalProjectsService.delete(id);
	}
	@HttpEndpoint({
		method: 'PATCH',
		path: ':id/unlink',
		summary: 'Отвязать арх. проект',
		validate: {
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UnLinkArchitecturalProject',
					schema: UnLinkArchitecturalProject,
				},
			],
		},
	})
	async unlinkArchitecturalProject(
		id: number,
		data: typeof UnLinkArchitecturalProject.static,
	) {
		return this.architecturalProjectsService.unlink(id, data.projectId);
	}
	@HttpEndpoint({
		method: 'PATCH',
		path: ':id/link',
		summary: 'Привязать арх. проект',
		validate: {
			request: [
				idParam(),
				{
					type: 'body',
					name: 'LinkArchitecturalProject',
					schema: LinkArchitecturalProject,
				},
			],
		},
	})
	async linkArchitecturalProject(
		id: number,
		data: typeof LinkArchitecturalProject.static,
	) {
		return this.architecturalProjectsService.link(id, data.projectId);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/labels',
		summary: 'Список',
		validate: {
			request: [idParam({ name: 'projectId' })],
			response: { schema: t.Array(ProjectLabelEntity) },
		},
	})
	async getLabelsOnArchitecturalProject(projectId: number) {
		return this.prismaService.projectLabel
			.findMany({
				where: { architecturalProjects: { some: { projectId } } },
			})
			.then((projects) => projects.map(mapProjectLabel));
	}
	@HttpEndpoint({
		method: 'POST',
		path: ':id/documents/generate',
		summary: 'Сгенерировать документ',
		validate: {
			response: {
				name: 'FileEntity',
				schema: FileEntity,
			},
			request: [idParam()],
		},
	})
	async generateArchitecturalProjectContract(id: number) {
		return this.documentsService.generateArchitecturalProjectContractTemplate(
			id,
		);
	}

	@HttpEndpoint({
		method: 'PUT',
		path: '/:projectId/labels',
		summary: 'Установить метки на проекте',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'ProcessProjectLabelRelationsDto',
					schema: ProcessProjectLabelRelationsDto,
				},
			],
		},
	})
	async setLabelsOnArchitecturalProject(
		projectId: number,
		data: typeof ProcessProjectLabelRelationsDto.static,
	) {
		return this.prismaService.$transaction(async (tx) => {
			await tx.labelOnArchitecturalProject.deleteMany({
				where: { projectId },
			});
			await tx.labelOnArchitecturalProject.createMany({
				data: data.labelIDs.map((labelId) => ({ labelId, projectId })),
			});
		});
	}
	@HttpEndpoint({
		method: 'DELETE',
		path: '/:projectId/labels/:labelId',
		summary: 'Удалить метку на проекте',
		validate: {
			request: [idParam({ name: 'projectId' }), idParam({ name: 'labelId' })],
		},
	})
	async deleteLabelOnArchitecturalProject(projectId: number, labelId: number) {
		return this.prismaService.labelOnArchitecturalProject.delete({
			where: { projectId_labelId: { projectId, labelId } },
		});
	}
}
