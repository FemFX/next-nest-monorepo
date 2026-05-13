import { Stream } from 'node:stream';
import { Controller, Inject, NotFoundException, Res } from '@nestjs/common';
import { ApiProduces, ApiTags } from '@nestjs/swagger';
import { AttachmentableEntity } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import archiver from 'archiver';
import type { Response } from 'express';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, idType, t } from 'src/libs/typebox';
import { attachmentableToEntityIdKeyMapper } from 'src/providers/prisma/mappers';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { S3Service } from 'src/providers/s3/s3.service';
import {
	AttachmentEntity,
	CreateAttachmentDto,
	CreateManyAttachmentDto,
	UpdateAttachmentDto,
	attachmentInclude,
	mapAttachment,
} from './models';

@ApiTags('attachments')
@Controller()
export class AttachmentsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly s3Service: S3Service,
	) {}

	@ApiProduces('application/zip')
	@HttpEndpoint({
		method: 'GET',
		path: 'attachments/download-zip',
		summary: 'Скачать в zip',
		validate: {
			request: [
				{
					name: 'ids',
					type: 'query',
					schema: t.Array(idType(), {
						uniqueItems: true,
						maxItems: 25,
						minItems: 1,
					}),
				},
			],
		},
	})
	async downloadAttachmentsAsZip(ids: number[], @Res() res: Response) {
		const zipStream = await this.downloadAttachments(ids);
		res.set({
			'Content-Type': 'application/zip',
			'Content-Disposition': 'attachment; filename="attachments.zip"',
		});
		zipStream.pipe(res);
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/attachments',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(AttachmentEntity),
			},
			request: [
				{
					name: 'entityType',
					type: 'query',
					schema: t.Reference<AttachmentableEntity>('AttachmentableEntity'),
				},
				{
					name: 'entityId',
					type: 'query',
					schema: idType(),
				},
			],
		},
	})
	async getAttachments(entityType: AttachmentableEntity, entityId: number) {
		return this.prismaService.attachment
			.findMany({
				where: { [attachmentableToEntityIdKeyMapper[entityType]]: entityId },
				include: attachmentInclude,
			})
			.then((attachments) => attachments.map(mapAttachment));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/attachments/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'AttachmentEntity',
				schema: AttachmentEntity,
			},
			request: [idParam()],
		},
	})
	async getAttachment(id: number) {
		return this.prismaService.attachment
			.findUniqueOrThrow({ where: { id }, include: attachmentInclude })
			.then(mapAttachment);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/attachments/bulk',
		summary: 'Создать несколько',
		validate: {
			response: {
				schema: Type.Array(AttachmentEntity),
			},
			request: [
				{
					type: 'body',
					name: 'CreateManyAttachmentDto',
					schema: CreateManyAttachmentDto,
				},
			],
		},
	})
	async createAttachments({ data }: typeof CreateManyAttachmentDto.static) {
		return this.prismaService
			.$transaction(async (tx) => {
				const attachments = await tx.attachment.createManyAndReturn({
					data: data.map(({ entityType, entityId, ...attachment }) => ({
						...attachment,

						entity: entityType,
						[attachmentableToEntityIdKeyMapper[entityType]]: entityId,
					})),
					select: { id: true },
				});
				return tx.attachment.findMany({
					where: { id: { in: attachments.map((e) => e.id) } },
					include: attachmentInclude,
				});
			})
			.then((attachments) => attachments.map(mapAttachment));
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/attachments',
		summary: 'Создать',
		validate: {
			response: {
				name: 'AttachmentEntity',
				schema: AttachmentEntity,
			},
			request: [
				{
					type: 'body',
					name: 'CreateAttachmentDto',
					schema: CreateAttachmentDto,
				},
			],
		},
	})
	async createAttachment({
		entityId,
		entityType,
		...data
	}: typeof CreateAttachmentDto.static) {
		const entityIdKey = attachmentableToEntityIdKeyMapper[entityType];
		return this.prismaService.attachment
			.create({
				data: {
					...data,
					entity: entityType,
					[entityIdKey]: entityId,
				},
				include: attachmentInclude,
			})
			.then(mapAttachment);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/attachments/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'AttachmentEntity',
				schema: AttachmentEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateAttachmentDto',
					schema: UpdateAttachmentDto,
				},
			],
		},
	})
	async updateAttachment(id: number, data: typeof UpdateAttachmentDto.static) {
		return this.prismaService.attachment
			.update({ where: { id }, data, include: attachmentInclude })
			.then(mapAttachment);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/attachments/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'AttachmentEntity',
				schema: AttachmentEntity,
			},
			request: [idParam()],
		},
	})
	async deleteAttachment(id: number) {
		return this.prismaService.attachment
			.delete({ where: { id }, include: attachmentInclude })
			.then(mapAttachment);
	}

	private async downloadAttachments(attachmentIds: Array<number>) {
		const attachments = await this.prismaService.attachment.findMany({
			where: { id: { in: attachmentIds } },
			select: {
				title: true,
				object: { select: { id: true, extension: true } },
			},
		});
		if (!attachments || attachments.length === 0) {
			throw new NotFoundException();
		}

		const zipStream = new Stream.PassThrough();
		const archive = archiver('zip', {
			zlib: { level: 9 },
		});
		archive.pipe(zipStream);
		await Promise.all(
			attachments.map(async (attachment, i) => {
				const s3Object = await this.s3Service.getFile(attachment.object.id);
				if (s3Object.Body) {
					const uint8Array = await s3Object.Body.transformToByteArray();
					archive.append(Buffer.from(uint8Array), {
						name: `${i + 1}_${
							attachment.title.endsWith(attachment.object.extension)
								? attachment.title
								: `${attachment.title}${attachment.object.extension}`
						}`,
					});
				}
			}),
		);
		await archive.finalize();
		return zipStream;
	}
}
