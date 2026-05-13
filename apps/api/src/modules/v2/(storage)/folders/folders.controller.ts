import { Controller, Inject, NotFoundException, Res } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import type { Response } from 'express';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, idType, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	type BaseFolderEntityProps,
	CopyFolderDto,
	CreateFolderDto,
	DeleteManyFoldersDto,
	FolderEntity,
	FolderNode,
	FolderTreeEntity,
	RecursiveFolderEntity,
	UpdateFolderDto,
	UpdateManyFoldersDto,
	baseFolderInclude,
	folderInclude,
	mapBaseFolder,
	mapFolder,
	mapRecursiveFolder,
} from './folders.models';

import Stream from 'node:stream';
import archiver from 'archiver';
import { S3Service } from 'src/providers/s3/s3.service';
import { createMany } from '../../../../libs/prisma';
import {
	FileEntity,
	FileEntityProps,
	fileInclude,
} from '../files/files.models';

@ApiTags('folders')
@Controller('folders')
export class FoldersController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly s3Service: S3Service,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(FolderEntity) },
			request: [
				{
					name: 'parentId',
					type: 'query',
					schema: t.Optional(idType({ minimum: 0 })),
				},
			],
		},
	})
	async getFolders(parentId: number) {
		return this.prismaService.folder
			.findMany({
				where: { parentId: parentId === 0 ? null : parentId },
				include: folderInclude,
			})
			.then((folders) => folders.map(mapFolder));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:id/download-zip',
		summary: 'Скачать в zip',
		validate: {
			request: [idParam()],
		},
	})
	async generateFolderArchive(id: number, @Res() res: Response) {
		const zipStream = await this.downloadAsZip(id);
		res.set({
			'Content-Type': 'application/zip',
			'Content-Disposition': 'attachment; filename="archive.zip"',
		});
		zipStream.pipe(res);
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'FolderTreeEntity', schema: FolderTreeEntity },
			request: [
				{ name: 'id', type: 'param' as const, schema: idType({ minimum: 0 }) },
			],
		},
	})
	async getFolder(id: number) {
		return this.findFoldersTree(id);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:id/copy',
		summary: 'Копировать',
		validate: {
			response: { name: 'FolderEntity', schema: FolderEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'CopyFolderDto', schema: CopyFolderDto },
			],
		},
	})
	async copyFolder(id: number, data: typeof CopyFolderDto.static) {
		return this.copy(id, data);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'FolderEntity', schema: FolderEntity },
			request: [
				{ type: 'body', name: 'CreateFolderDto', schema: CreateFolderDto },
			],
		},
	})
	async createFolder(data: typeof CreateFolderDto.static) {
		return this.prismaService.folder
			.create({
				data: { ...data, parentId: data.parentId === 0 ? null : data.parentId },
				include: folderInclude,
			})
			.then(mapFolder);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: 'bulk',
		summary: 'Обновить несколько',
		validate: {
			response: { schema: t.Array(FolderEntity) },
			request: [
				{
					type: 'body',
					name: 'UpdateManyFoldersDto',
					schema: UpdateManyFoldersDto,
				},
			],
		},
	})
	async updateFolders({ data, ids }: typeof UpdateManyFoldersDto.static) {
		return this.prismaService
			.$transaction(async (tx) =>
				Promise.all(
					ids.map(async (id) =>
						tx.folder.update({
							where: { id },
							data: {
								...data,
								parentId: data.parentId === 0 ? null : data.parentId,
							},
							include: folderInclude,
						}),
					),
				),
			)
			.then((folders) => folders.map(mapFolder));
	}
	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'FolderEntity', schema: FolderEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateFolderDto', schema: UpdateFolderDto },
			],
		},
	})
	async updateFolder(id: number, data: typeof UpdateFolderDto.static) {
		return this.prismaService.folder
			.update({
				where: { id },
				data: {
					...data,
					parentId: data.parentId === 0 ? null : data.parentId,
				},
				include: folderInclude,
			})
			.then(mapFolder);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: 'bulk/delete',
		summary: 'Удалить несколько',
		validate: {
			response: { schema: t.Array(FolderEntity) },
			request: [
				{
					type: 'body',
					name: 'DeleteManyFoldersDto',
					schema: DeleteManyFoldersDto,
				},
			],
		},
	})
	async deleteFolders(data: typeof DeleteManyFoldersDto.static) {
		return this.prismaService
			.$transaction(async (tx) => {
				const foldersForDelete = await tx.folder.findMany({
					where: { id: { in: data.ids } },
					include: folderInclude,
				});
				await tx.folder.deleteMany({ where: { id: { in: data.ids } } });
				return foldersForDelete;
			})
			.then((folders) => folders.map((folder) => mapFolder(folder)));
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'FolderEntity', schema: FolderEntity },
			request: [idParam()],
		},
	})
	async deleteFolder(id: number) {
		return this.prismaService.folder
			.delete({ where: { id }, include: folderInclude })
			.then(mapFolder);
	}

	private async downloadAsZip(id: number) {
		const folderTree = await this.findFoldersTree(id);
		const zipStream = new Stream.PassThrough();
		const archive = archiver('zip', { zlib: { level: 9 } });
		archive.pipe(zipStream);

		const fileCache: Record<string, Buffer> = {};
		await this.addFolderToArchive(archive, folderTree, '', fileCache);

		await archive.finalize();

		return zipStream;
	}

	private async findFoldersTree(
		id: number,
	): Promise<typeof FolderTreeEntity.static> {
		const tree = await this.getFoldersTree();
		const breadcrumbs: { title: string; folderId: number }[] = [];
		const folder = this.findFolderInTree(tree, id, breadcrumbs);
		if (!folder) {
			throw new NotFoundException();
		}
		return {
			...mapRecursiveFolder(folder),
			breadcrumbs,
		};
	}

	private async copy(
		id: number,
		{ destinationId, ...data }: typeof CopyFolderDto.static,
	) {
		return this.prismaService
			.$transaction(async (tx) => {
				async function copyFolder(
					folderId: number,
					parentId: number | null,
					title?: string,
					description?: string | null,
					addCopySuffix?: boolean,
				): Promise<number> {
					const folder = await tx.folder.findUniqueOrThrow({
						where: { id: folderId },
						include: { files: true, folders: true },
					});
					const newFolder = await tx.folder.create({
						data: {
							parentId,
							title: `${title ?? folder.title}${addCopySuffix ? ' (копия)' : ''}`,
							description: description ?? folder.description,
							files: createMany(
								folder.files.map((file) => ({
									title: file.title,
									description: file.description,
									order: file.order,
									objectId: file.objectId,
								})),
							),
						},
					});
					await Promise.all(
						folder.folders.map((subFolder) =>
							copyFolder(subFolder.id, newFolder.id),
						),
					);
					return newFolder.id;
				}

				const newFolderId = await copyFolder(
					id,
					destinationId === 0 ? null : destinationId,
					data.title,
					data.description,
					true,
				);

				return tx.folder.findUniqueOrThrow({
					where: {
						id: newFolderId,
					},
					include: folderInclude,
				});
			})
			.then(mapFolder);
	}

	private async addFolderToArchive(
		archive: archiver.Archiver,
		folder:
			| typeof RecursiveFolderEntity.static
			| typeof FolderTreeEntity.static,
		path: string,
		fileCache: Record<string, Buffer>,
	) {
		if (folder.files.length > 0) {
			await this.addFilesToArchive(archive, folder.files, path, fileCache);
		}

		await Promise.all(
			folder.folders.map(async (subfolder, i) => {
				const newPath = `${path}${i + 1}_${subfolder.title}/`;

				if (subfolder.files.length === 0 && subfolder.folders.length === 0) {
					archive.append('', { name: newPath });
				} else {
					await this.addFolderToArchive(archive, subfolder, newPath, fileCache);
				}
			}),
		);
	}

	private async addFilesToArchive(
		archive: archiver.Archiver,
		files: (typeof FileEntity.static)[],
		path: string,
		fileCache: Record<string, Buffer>,
	) {
		await Promise.all(
			files.map(async (file, i) => {
				const fileData = await this.getFileData(file.object.id, fileCache);

				if (fileData) {
					archive.append(fileData, {
						name: `${path}${i + 1}_${
							file.title.endsWith(file.object.extension)
								? file.title
								: `${file.title}${file.object.extension}`
						}`,
					});
				}
			}),
		);
	}

	private async getFileData(
		id: string,
		fileCache: Record<string, Buffer>,
	): Promise<Buffer | null> {
		if (fileCache[id]) {
			return fileCache[id];
		}

		const s3Object = await this.s3Service.getFile(id);

		if (s3Object.Body) {
			const uint8Array = await s3Object.Body.transformToByteArray();
			const fileData = Buffer.from(uint8Array);
			fileCache[id] = fileData;
			return fileData;
		}

		return null;
	}

	private async getFoldersTree(): Promise<FolderNode> {
		const [rootFiles, folders] = await this.prismaService.$transaction(
			async (tx) =>
				Promise.all([
					tx.file.findMany({
						where: { folderId: null },
						include: fileInclude,
					}),
					tx.folder.findMany({
						include: {
							...baseFolderInclude,
							folders: { select: { id: true } },
							files: {
								include: fileInclude,
							},
						},
					}),
				]),
		);

		const rootDatabaseFolders: DatabaseFolder[] = [];
		const foldersMap = new Map<number, DatabaseFolder>();
		for (const folder of folders) {
			if (folder.parentId === null) {
				rootDatabaseFolders.push(folder);
			} else {
				foldersMap.set(folder.id, folder);
			}
		}

		function toFolderNode(
			level: number,
			{ folders, files, ...data }: DatabaseFolder,
		): FolderNode {
			const mappedFolders = folders.map((folder) =>
				toFolderNode(level + 1, foldersMap.get(folder.id) as DatabaseFolder),
			);
			return {
				...data,
				size:
					mappedFolders.reduce((a, b) => a + b.size, BigInt(0)) +
					files.reduce((a, b) => a + b.object.size, BigInt(0)),
				level,
				folders: mappedFolders,
				files,
			};
		}

		const rootFolders = rootDatabaseFolders.map((folder) =>
			toFolderNode(1, folder),
		);

		return {
			id: 0,
			order: 0,
			title: 'Диск',
			description: '',
			size:
				rootFolders.reduce((a, b) => a + b.size, BigInt(0)) +
				rootFiles.reduce((a, b) => a + b.object.size, BigInt(0)),
			level: 0,
			folders: rootFolders,
			files: rootFiles,
			canCreateFiles: true,
			canCreateFolders: true,
			allowedFileTypes: ['*'],
			parentId: null,
			systemType: null,
			isArchived: false,
			ownerId: null,
			project: null,
			architecturalProject: null,
			projectDocuments: null,
			projectArchitecturalDocuments: null,
			projectMediaFiles: null,
			createdAt: new Date('1970-01-01T00:00:00.000Z'),
			updatedAt: new Date('1970-01-01T00:00:00.000Z'),
		};
	}

	private findFolderInTree(
		node: FolderNode,
		id: number,
		breadcrumbs: { title: string; folderId: number }[],
	): FolderNode | null {
		if (node.id === id) {
			breadcrumbs.push({
				title: mapBaseFolder(node).title,
				folderId: node.id,
			});
			return node;
		}

		for (const folder of node.folders) {
			const result = this.findFolderInTree(folder, id, breadcrumbs);
			if (result) {
				breadcrumbs.unshift({
					title: mapBaseFolder(node).title,
					folderId: node.id,
				});
				return result;
			}
		}

		return null;
	}
}

type DatabaseFolder = BaseFolderEntityProps & {
	folders: { id: number }[];
	files: FileEntityProps[];
};
