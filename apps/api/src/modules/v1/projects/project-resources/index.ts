import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProjectStatus } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectResourceDto,
	ProjectResourceEntity,
	UpdateProjectResourceDto,
	mapProjectResource,
	projectResourceInclude,
} from './models';

@ApiTags('projects-resources')
@Controller()
export class ProjectResourcesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-resources',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectResourceEntity),
			},
			request: [
				{ type: 'query', name: 'workId', schema: Type.Optional(Type.Number()) },
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(Type.Number()),
				},
				{
					type: 'query',
					name: 'projectStatus',
					schema: Type.Optional(t.Reference<ProjectStatus>('ProjectStatus')),
				},
			],
		},
	})
	async getProjectResources(
		workId?: number,
		projectId?: number,
		projectStatus?: ProjectStatus,
	) {
		const options = {
			workId,
			projectId,
			projectStatus,
		};

		return this.prismaService.projectResource
			.findMany({
				where: {
					isCanceled: false,
					AND: [
						options.workId ? { workId: options.workId } : {},
						options.projectId
							? { work: { stage: { projectId: options.projectId } } }
							: {},
						options.projectStatus
							? {
									work: {
										stage: { project: { status: options.projectStatus } },
									},
								}
							: {},
					],
				},
				orderBy: [
					{ work: { factStartedAt: 'asc' } },
					{ work: { startedAt: 'asc' } },
					{ order: 'asc' },
					{ id: 'asc' },
				],
				include: projectResourceInclude,
			})
			.then((projectResources) => projectResources.map(mapProjectResource));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-resources/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ProjectResourceEntity',
				schema: ProjectResourceEntity,
			},
			request: [idParam()],
		},
	})
	async getProjectResource(id: number) {
		return this.prismaService.projectResource
			.findUniqueOrThrow({
				where: { id },
				include: projectResourceInclude,
			})
			.then(mapProjectResource);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/project-works/:workId/resources',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectResourceEntity',
				schema: ProjectResourceEntity,
			},
			request: [
				idParam({ name: 'workId' }),
				{
					type: 'body',
					name: 'CreateProjectResourceDto',
					schema: CreateProjectResourceDto,
				},
			],
		},
	})
	async createProjectResource(
		workId: number,
		{
			isInteger,
			volume,
			unitPrice,
			...data
		}: typeof CreateProjectResourceDto.static,
	) {
		const projectWork = await this.prismaService.projectWork.findUniqueOrThrow({
			where: { id: workId },
			select: {
				stage: { select: { project: { select: { status: true } } } },
			},
		});
		const projectStatus = projectWork.stage.project.status;
		const createData = {
			...data,
			workId,
			actualUnitPrice: unitPrice,
			actualVolume: volume,
			...(projectStatus === ProjectStatus.Draft && {
				planUnitPrice: unitPrice,
				planVolume: volume,
			}),
		};
		return this.prismaService.projectResource
			.create({ data: createData, include: projectResourceInclude })
			.then(mapProjectResource);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-resources/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectResourceEntity',
				schema: ProjectResourceEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectResourceDto',
					schema: UpdateProjectResourceDto,
				},
			],
		},
	})
	async updateProjectResource(
		id: number,
		{ volume, unitPrice, ...data }: typeof UpdateProjectResourceDto.static,
	) {
		const projectResource =
			await this.prismaService.projectResource.findUniqueOrThrow({
				where: { id },
				select: {
					work: {
						select: {
							stage: { select: { project: { select: { status: true } } } },
						},
					},
				},
			});
		const projectStatus = projectResource.work.stage.project.status;
		const updateData = {
			...data,
			actualUnitPrice: unitPrice,
			actualVolume: volume,
			...(projectStatus === ProjectStatus.Draft && {
				planUnitPrice: unitPrice,
				planVolume: volume,
			}),
		};

		const updatedResource = await this.prismaService.projectResource.update({
			where: { id },
			include: projectResourceInclude,
			data: updateData,
		});

		return mapProjectResource(updatedResource);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-resources/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectResourceEntity',
				schema: ProjectResourceEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectResource(id: number) {
		return this.prismaService.projectResource
			.delete({
				where: { id },
				include: projectResourceInclude,
			})
			.then(mapProjectResource);
	}
}
