import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connect } from 'src/libs/prisma';
import { idParam, idType, t } from 'src/libs/typebox';
import { mediableToEntityIdKeyMapper } from 'src/providers/prisma/mappers';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateManyProjectMediaDto,
	CreateManyProjectMediaFromFileDto,
	CreateProjectMediaDto,
	CreateProjectMediaFromFileDto,
	UpdateProjectMediaDto,
} from './models';
import {
	ProjectMediaEntity,
	mapProjectMedia,
	projectMediaInclude,
} from './models';
import {
	PathMediableEntity,
	transformMediableEntity,
} from './project-mediable.entity';

@ApiTags('project-media')
@Controller('project-media-files')
export class ProjectMediaController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectMediaEntity),
			},
			request: [
				{
					name: 'entityType',
					type: 'query',
					// pipes: [MediableEntityPipe],
					schema: Type.Optional(
						t.Reference<PathMediableEntity>('PathMediableEntity'),
					),
				},
				{
					name: 'entityId',
					type: 'query',
					schema: Type.Optional(idType()),
				},
				{
					name: 'projectId',
					type: 'query',
					schema: Type.Optional(idType()),
				},
				{
					name: 'stageWithWorks',
					type: 'query',
					schema: Type.Optional(Type.Boolean()),
				},
			],
		},
	})
	async getProjectMedia(
		entity?: PathMediableEntity,
		entityId?: number,
		projectId?: number,
		stageWithWorks?: boolean,
	) {
		const entityKeyId = entity
			? mediableToEntityIdKeyMapper[transformMediableEntity(entity)]
			: undefined;
		return this.prismaService.projectMediaFile
			.findMany({
				where: {
					...(projectId
						? {
								OR: [
									{ stage: { projectId } },
									{ work: { stage: { projectId } } },
									{ report: { projectId } },
									{
										file: { folder: { projectMediaFiles: { id: projectId } } },
									},
								],
							}
						: {}),
					...(entityKeyId && entityId
						? {
								OR: [
									{ [entityKeyId]: entityId },
									{
										...(stageWithWorks && entity === PathMediableEntity.Stage
											? { work: { stageId: entityId } }
											: {}),
									},
								],
							}
						: {}),
				},
				include: projectMediaInclude,
			})
			.then((projectMediaFiles) => projectMediaFiles.map(mapProjectMedia));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:entityType/:entityId/file/:fileId',
		summary: 'Список',
		validate: {
			response: {
				schema: ProjectMediaEntity,
				name: 'ProjectMediaEntity',
			},
			request: [
				{
					name: 'entityType',
					type: 'param',
					// pipes: [MediableEntityPipe],
					schema: t.Reference<PathMediableEntity>('PathMediableEntity'),
				},
				idParam({ name: 'entityId' }),
				idParam({ name: 'fileId' }),
			],
		},
	})
	async getProjectMediaFile(
		entity: PathMediableEntity,
		entityId: number,
		fileId: number,
	) {
		const entityKeyId =
			mediableToEntityIdKeyMapper[transformMediableEntity(entity)];
		return this.prismaService.projectMediaFile
			.findFirstOrThrow({
				where: { fileId, [entityKeyId]: entityId },
				include: projectMediaInclude,
			})
			.then(mapProjectMedia);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:entityType/:entityId',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectMediaEntity',
				schema: ProjectMediaEntity,
			},
			request: [
				{
					name: 'entityType',
					type: 'param',
					// pipes: [MediableEntityPipe],
					schema: t.Reference<PathMediableEntity>('PathMediableEntity'),
				},
				idParam({ name: 'entityId' }),
				{
					type: 'body',
					name: 'CreateProjectMediaDto',
					schema: CreateProjectMediaDto,
				},
			],
		},
	})
	async createProjectMedia(
		entity: PathMediableEntity,
		entityId: number,
		data: typeof CreateProjectMediaDto.static,
	) {
		const entityKeyId =
			mediableToEntityIdKeyMapper[transformMediableEntity(entity)];
		return this.prismaService.projectMediaFile
			.create({
				data: {
					file: {
						create: {
							...data,
							folderId: data.folderId === 0 ? null : data.folderId,
						},
					},
					[entityKeyId.replace('Id', '')]: connect(entityId),
				},
				include: projectMediaInclude,
			})
			.then(mapProjectMedia);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'bulk',
		summary: 'Создать',
		validate: {
			response: {
				schema: Type.Array(ProjectMediaEntity),
			},
			request: [
				{
					type: 'body',
					name: 'CreateManyProjectMediaDto',
					schema: CreateManyProjectMediaDto,
				},
			],
		},
	})
	async createProjectMediaBulk({
		data,
	}: typeof CreateManyProjectMediaDto.static) {
		const createdMediaFiles = await this.prismaService.$transaction(
			async (tx) => {
				return Promise.all(
					data.map(({ stageId, reportId, workId, ...fileData }) =>
						tx.projectMediaFile.create({
							data: {
								stage: connect(stageId),
								work: connect(workId),
								report: connect(reportId),
								file: {
									create: {
										...fileData,
										folderId:
											fileData.folderId === 0 ? null : fileData.folderId,
									},
								},
							},
							include: projectMediaInclude,
						}),
					),
				);
			},
		);

		return createdMediaFiles.map(mapProjectMedia);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'fromFile/:fileId/create',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectMediaEntity',
				schema: ProjectMediaEntity,
			},
			request: [
				{
					type: 'body',
					name: 'CreateProjectMediaFromFileDto',
					schema: CreateProjectMediaFromFileDto,
				},
				idParam({ name: 'fileId' }),
			],
		},
	})
	async createProjectMediaFromFile(
		data: typeof CreateProjectMediaFromFileDto.static,
		fileId: number,
	) {
		return this.prismaService.projectMediaFile
			.upsert({
				where: { fileId },
				update: { ...data },
				create: {
					fileId,
					...data,
				},
				include: projectMediaInclude,
			})
			.then(mapProjectMedia);
	}
	@HttpEndpoint({
		method: 'POST',
		path: 'fromFile-bulk',
		summary: 'Создать',
		validate: {
			response: {
				schema: Type.Array(ProjectMediaEntity),
			},
			request: [
				{
					type: 'body',
					name: 'CreateManyProjectMediaFromFileDto',
					schema: CreateManyProjectMediaFromFileDto,
				},
			],
		},
	})
	async createManyProjectMediaFromFile({
		ids,
		data,
	}: typeof CreateManyProjectMediaFromFileDto.static) {
		return this.prismaService
			.$transaction((tx) =>
				Promise.all(
					ids.map((fileId) =>
						tx.projectMediaFile.upsert({
							where: { fileId },
							update: { ...data },
							create: {
								fileId,
								...data,
							},
							include: projectMediaInclude,
						}),
					),
				),
			)
			.then((results) => results.map(mapProjectMedia));
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectMediaEntity',
				schema: ProjectMediaEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectMediaDto',
					schema: UpdateProjectMediaDto,
				},
			],
		},
	})
	async updateProjectMedia(
		id: number,
		data: typeof UpdateProjectMediaDto.static,
	) {
		return this.prismaService.projectMediaFile
			.update({
				where: { id },
				data,
				include: projectMediaInclude,
			})
			.then(mapProjectMedia);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectMediaEntity',
				schema: ProjectMediaEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectMedia(id: number) {
		return this.prismaService.projectMediaFile
			.delete({ where: { id }, include: projectMediaInclude })
			.then(mapProjectMedia);
	}
}
