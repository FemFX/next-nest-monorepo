import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectDocumentationFileDto,
	ProjectDocumentationFileEntity,
	UpdateProjectDocumentationFileDto,
	mapProjectDocumentationFile,
	projectDocumentationFileInclude,
} from './models';

@ApiTags('project-documentation-files')
@Controller()
export class ProjectDocumentationFilesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:projectId/project-documentation',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectDocumentationFileEntity),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getProjectDocumentationFiles(projectId: number) {
		return this.prismaService.projectArchitecturalDocumentationFile
			.findMany({
				where: { projectId },
				include: projectDocumentationFileInclude,
				orderBy: { title: 'desc' },
			})
			.then((files) => files.map(mapProjectDocumentationFile));
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/project-documentation',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectDocumentationFileEntity',
				schema: ProjectDocumentationFileEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectDocumentationFileDto',
					schema: CreateProjectDocumentationFileDto,
				},
			],
		},
	})
	async createProjectDocumentationFile(
		projectId: number,
		data: typeof CreateProjectDocumentationFileDto.static,
	) {
		return this.prismaService.projectArchitecturalDocumentationFile
			.create({
				data: {
					...data,
					projectId,
				},
				include: projectDocumentationFileInclude,
			})
			.then(mapProjectDocumentationFile);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-documentation/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectDocumentationFileEntity',
				schema: ProjectDocumentationFileEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectDocumentationFileDto',
					schema: UpdateProjectDocumentationFileDto,
				},
			],
		},
	})
	async updateProjectDocumentationFile(
		id: number,
		data: typeof UpdateProjectDocumentationFileDto.static,
	) {
		return this.prismaService.projectArchitecturalDocumentationFile
			.update({
				where: { id },
				data,
				include: projectDocumentationFileInclude,
			})
			.then(mapProjectDocumentationFile);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-documentation/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectDocumentationFileEntity',
				schema: ProjectDocumentationFileEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectDocumentationFile(id: number) {
		return this.prismaService.projectArchitecturalDocumentationFile
			.delete({ where: { id }, include: projectDocumentationFileInclude })
			.then(mapProjectDocumentationFile);
	}
}
