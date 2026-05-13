import {
	Body,
	Controller,
	Inject,
	MaxFileSizeValidator,
	ParseFilePipe,
	Post,
	Req,
	Res,
	UploadedFile,
	UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiProduces, ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import type { Request, Response } from 'express';
import { HttpEndpoint, Nullable } from 'nestjs-typebox';
import { idType, t } from 'src/libs/typebox';
import type { EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { StorageObjectEntity } from '../storage-objects/storage-objects.models';
import {
	LightStorageItemEntity,
	ReorderStorageItemDto,
	StorageItemsEntity,
} from './storage.models';
import { StorageService } from './storage.service';

@ApiTags('storage')
@Controller('storage')
export class StorageController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly storageService: StorageService,
	) {}

	/** Просмотр */
	@ApiProduces('application/octet-stream')
	@HttpEndpoint({
		method: 'GET',
		path: '/view/:id',
		summary: 'Просмотр',
		validate: {
			response: {
				// TODO
				schema: Type.Any(),
			},
			request: [{ name: 'id', type: 'param', schema: Type.String() }],
		},
	})
	async viewStorageObject(
		id: string,
		@Req() req: Request,
		@Res({ passthrough: true }) res: Response,
	) {
		return this.storageService.getFile(id, req, res);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/upload',
		summary: 'Загрузить файл',
	})
	@UseInterceptors(FileInterceptor('file'))
	@ApiConsumes('multipart/form-data')
	@ApiBody({
		schema: {
			type: 'object',
			properties: {
				file: {
					type: 'string',
					format: 'binary',
					description: 'Файл для загрузки в формате binary',
				},
			},
			required: ['file'],
		},
	})
	async uploadFile(
		@UploadedFile(
			new ParseFilePipe({
				validators: [
					new MaxFileSizeValidator({
						// maxSize: 200 * 1024 * 1024, // 200 MB limit
						maxSize: 2 * 1024 * 1024 * 1024, // 2 GB limit
						message: 'File is too large.',
					}),
				],
			}),
		)
		file: Express.Multer.File,
	) {
		return this.storageService.uploadFile(file);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: StorageItemsEntity },
			request: [
				{
					name: 'folderId',
					type: 'query',
					schema: Type.Optional(idType({ minimum: 0 })),
				},
			],
		},
	})
	async getStorageItems(folderId?: number) {
		return this.storageService.getList(folderId ?? 0);
	}

	@HttpEndpoint({
		method: 'GET',
		path: 'all-items',
		summary: 'Глобальное хранилище',
		validate: { response: { schema: Type.Array(LightStorageItemEntity) } },
	})
	async getAllStorageItems() {
		return this.storageService.getAllItems();
	}

	/** Отсортировать */
	@Post('/reorder')
	async reorderStorageItems(
		@Body() data: (typeof ReorderStorageItemDto.static)[],
	) {
		return this.storageService.reorder(data);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/trash-items',
		summary: 'Корзина',
		validate: { response: { schema: Type.Array(StorageObjectEntity) } },
	})
	async getTrashObjects() {
		return this.prismaService.storageObject.findMany({
			where: { files: { none: {} }, attachments: { none: {} } },
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/objects-by-hash/:hash',
		summary: 'Найти по sha256',
		validate: {
			response: { name: 'StorageObjectEntity', schema: StorageObjectEntity },
			request: [{ type: 'param', name: 'hash', schema: Type.String() }],
		},
	})
	async getStorageObjectBySHA256(hash: string) {
		return this.storageService.storageObjectBySHA256(hash);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/size',
		summary: 'Размер диска',
		validate: {
			response: { schema: Type.Object({ size: Nullable(t.BigInt()) }) },
		},
	})
	async getTotalSize() {
		return this.prismaService.storageObject
			.aggregate({ _sum: { size: true } })
			.then((e) => ({
				size: e._sum.size,
			}));
	}
}
