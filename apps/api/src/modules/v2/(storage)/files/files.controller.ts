import { Body, Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connect } from 'src/libs/prisma';
import { idParam, idType, t } from 'src/libs/typebox';
import type { EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CopyFileDto,
	CreateFileDto,
	CreateFileVersionDto,
	CreateManyFilesDto,
	DeleteManyFilesDto,
	FileEntity,
	UpdateFileDto,
	UpdateManyFilesDto,
	fileInclude,
	mapFile,
} from './files.models';

@ApiTags('files')
@Controller('files')
export class FilesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(FileEntity) },
			request: [
				{
					name: 'folderId',
					type: 'query',
					schema: t.Optional(idType({ minimum: 0 })),
				},
			],
		},
	})
	async getFiles(folderId?: number) {
		return this.prismaService.file
			.findMany({
				where: { folderId: folderId === 0 ? null : folderId },
				include: fileInclude,
				orderBy: [{ order: 'asc' }, { title: 'asc' }, { id: 'desc' }],
			})
			.then((files) => files.map(mapFile));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'FileEntity', schema: FileEntity },
			request: [idParam()],
		},
	})
	async getFile(id: number) {
		return this.prismaService.file
			.findUniqueOrThrow({ where: { id }, include: fileInclude })
			.then(mapFile);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { schema: FileEntity, name: 'FileEntity' },
			request: [{ type: 'body', name: 'CreateFileDto', schema: CreateFileDto }],
		},
	})
	async createFile(
		@Body() {
			folderId,
			projectDocumentationId,
			...data
		}: typeof CreateFileDto.static,
	) {
		return this.prismaService.file
			.create({
				data: {
					...data,
					folderId: folderId === 0 ? null : folderId,
					projectArchitecturalDocumentation: connect(projectDocumentationId),
				},
				include: fileInclude,
			})
			.then(mapFile);
	}

	@HttpEndpoint({
		method: 'POST',
		path: 'bulk',
		summary: 'Создать несколько',
		validate: {
			response: { schema: t.Array(FileEntity) },
			request: [
				{
					type: 'body',
					name: 'CreateManyFilesDto',
					schema: CreateManyFilesDto,
				},
			],
		},
	})
	async createFiles(@Body() data: typeof CreateManyFilesDto.static) {
		return this.prismaService
			.$transaction(async (tx) => {
				const createdFiles = await tx.file.createManyAndReturn({
					data: data.map(({ projectDocumentationId, ...file }) => ({
						...file,
						folderId: file.folderId === 0 ? null : file.folderId,
						projectArchitecturalDocumentation: connect(projectDocumentationId),
					})),
					select: { id: true },
				});
				return tx.file.findMany({
					where: { id: { in: createdFiles.map((e) => e.id) } },
					include: fileInclude,
				});
			})
			.then((files) => files.map(mapFile));
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':id/copy',
		summary: 'Копировать',
		validate: {
			response: { schema: FileEntity, name: 'FileEntity' },
			request: [
				idParam(),
				{ name: 'CopyFileDto', type: 'body', schema: CopyFileDto },
			],
		},
	})
	async copyFile(
		id: number,
		{ destinationId, title, description }: typeof CopyFileDto.static,
	) {
		const file = await this.prismaService.file.findUniqueOrThrow({
			where: { id },
			select: {
				title: true,
				description: true,
				objectId: true,
				projectArchitecturalDocumentation: { select: { id: true } },
			},
		});
		const projectDocumentationId = file.projectArchitecturalDocumentation?.id;
		return this.prismaService.file
			.create({
				data: {
					title: `${title ?? file.title} (копия)`,
					description: description ?? file.description,
					objectId: file.objectId,
					folderId: destinationId === 0 ? null : destinationId,
					projectArchitecturalDocumentation: connect(projectDocumentationId),
				},
				include: fileInclude,
			})
			.then(mapFile);
	}

	@HttpEndpoint({
		method: 'POST',
		path: ':id/version',
		summary: 'Создать версию',
		validate: {
			response: { schema: FileEntity, name: 'FileEntity' },
			request: [
				idParam(),
				{
					type: 'body',
					name: 'CreateFileVersionDto',
					schema: CreateFileVersionDto,
				},
			],
		},
	})
	async createFileVersion(
		id: number,
		data: typeof CreateFileVersionDto.static,
	) {
		return this.prismaService.file.createVersion(id, data);
	}
	@HttpEndpoint({
		method: 'PATCH',
		path: 'bulk',
		summary: 'Обновить несколько',
		validate: {
			response: { schema: t.Array(FileEntity) },
			request: [
				{
					type: 'body',
					name: 'UpdateManyFilesDto',
					schema: UpdateManyFilesDto,
				},
			],
		},
	})
	async updateFiles({ data, ids }: typeof UpdateManyFilesDto.static) {
		return this.prismaService
			.$transaction(async (tx) =>
				Promise.all(
					ids.map(async (id) =>
						tx.file.update({
							where: { id },
							data: {
								...data,
								folderId: data.folderId === 0 ? null : data.folderId,
							},
							include: fileInclude,
						}),
					),
				),
			)
			.then((files) => files.map(mapFile));
	}
	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'FileEntity', schema: FileEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateFileDto', schema: UpdateFileDto },
			],
		},
	})
	async updateFile(
		id: number,
		{ folderId, ...data }: typeof UpdateFileDto.static,
	) {
		return this.prismaService.file
			.update({
				where: { id },
				data: {
					...data,
					folderId: folderId === 0 ? null : folderId,
				},
				include: fileInclude,
			})
			.then(mapFile);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: 'bulk',
		summary: 'Удалить несколько',
		validate: {
			response: { schema: t.Array(FileEntity) },
			request: [
				{
					type: 'body',
					name: 'DeleteManyFilesDto',
					schema: DeleteManyFilesDto,
				},
			],
		},
	})
	async deleteFiles(data: typeof DeleteManyFilesDto.static) {
		return this.prismaService
			.$transaction(async (tx) => {
				const filesForDelete = await tx.file.findMany({
					where: { id: { in: data.ids } },
					include: fileInclude,
				});
				await tx.file.deleteMany({ where: { id: { in: data.ids } } });
				return filesForDelete;
			})
			.then((files) => files.map((file) => mapFile(file)));
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'FileEntity', schema: FileEntity },
			request: [idParam()],
		},
	})
	async deleteFile(id: number) {
		return this.prismaService.file
			.delete({ where: { id }, include: fileInclude })
			.then(mapFile);
	}
}
