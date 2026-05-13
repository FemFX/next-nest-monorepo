import { createHash } from 'node:crypto';
import {
	Inject,
	Injectable,
	NotFoundException,
	StreamableFile,
} from '@nestjs/common';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import type { Request, Response } from 'express';
import type { EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { S3Service } from 'src/providers/s3/s3.service';
import { FileEntityProps, fileInclude, mapFile } from '../files/files.models';
import {
	type BaseFolderEntityProps,
	FolderNode,
	FolderTreeEntity,
	baseFolderInclude,
	mapBaseFolder,
	mapRecursiveFolder,
} from '../folders/folders.models';
import {
	LightStorageItemEntity,
	ReorderStorageItemDto,
	mapLightStorageItem,
	mapStorageItems,
} from './storage.models';

@Injectable()
export class StorageService {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly s3Service: S3Service,
	) {}

	public async uploadFile(file: Express.Multer.File) {
		return this.s3Service.uploadStorageObject(file);
	}

	public async getList(folderId: number) {
		return this.findFoldersTree(folderId).then(mapStorageItems);
	}

	public async getAllItems(): Promise<
		(typeof LightStorageItemEntity.static)[]
	> {
		const folders = await this.prismaService.folder
			.findMany({
				include: baseFolderInclude,
			})
			.then((folders) =>
				folders.map((folder) =>
					mapLightStorageItem({
						folder: mapBaseFolder(folder),
					}),
				),
			);
		const files = await this.prismaService.file
			.findMany({ include: fileInclude })
			.then((files) =>
				files.map((file) => mapLightStorageItem({ file: mapFile(file) })),
			);

		return [...folders, ...files];
	}

	public async getFile(id: string, req: Request, res: Response) {
		const file = await this.prismaService.storageObject.findUniqueOrThrow({
			where: { id },
		});

		const tag = `W/"file-id-${file.id}"`;

		if (req.headers['if-none-match'] === tag) {
			res.status(304);
			return;
		}

		const s3Object = await this.s3Service.getFile(id);

		if (!s3Object.Body) {
			throw new NotFoundException('File not found');
		}

		res.contentType(file.mimeType);
		const safeFilename = encodeURIComponent(file.originalFilename);
		res.setHeader(
			'Content-Disposition',
			`${file.mimeType.startsWith('image') ? 'inline' : 'attachment'}; filename="${safeFilename}"`,
		);
		res.setHeader('ETag', tag);
		res.setHeader('Cache-Control', 'public, max-age=3600');

		return new StreamableFile(await s3Object.Body.transformToByteArray());
	}

	public async reorder(data: (typeof ReorderStorageItemDto.static)[]) {
		return this.prismaService.$transaction(async (tx) =>
			Promise.all(
				data.map(({ itemId: id, itemType, order }) => {
					if (itemType === 'folder') {
						return tx.folder.update({ where: { id }, data: { order } });
					}
					return tx.file.update({ where: { id }, data: { order } });
				}),
			),
		);
	}

	public async storageObjectBySHA256(hash: string) {
		return this.prismaService.storageObject.findUniqueOrThrow({
			where: { hash },
		});
	}

	public async downloadFile(fileId: string) {
		const s3Object = await this.s3Service.getFile(fileId);

		if (!s3Object.Body) {
			throw new NotFoundException('File not found in S3');
		}

		return s3Object.Body.transformToByteArray();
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

export function calculateHash(buffer: Buffer) {
	const hash = createHash('sha256');

	const chunkSize = 1024 * 1024 * 1024;
	const chunks = Math.ceil(buffer.length / chunkSize);

	for (let i = 0; i < chunks; i++) {
		hash.update(
			new Uint8Array(buffer.subarray(i * chunkSize, (i + 1) * chunkSize)),
		);
	}

	return hash.digest('hex');
}

type DatabaseFolder = BaseFolderEntityProps & {
	folders: { id: number }[];
	files: FileEntityProps[];
};
