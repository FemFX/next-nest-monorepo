import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { Controller, Inject, NotFoundException } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import AdmZip from 'adm-zip';
import createReport from 'docx-templates';
import mammoth from 'mammoth';
import { HttpEndpoint } from 'nestjs-typebox';
import { OptionsItemDto, idParam, idType, t } from 'src/libs/typebox';
import { StorageObjectEntity } from 'src/modules/v2/(storage)/storage-objects/storage-objects.models';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { S3Service } from '../../../../providers/s3/s3.service';
import {
	CreateProjectSpecificationLineDto,
	CreateProjectSpecificationLinesDto,
	HandleProjectSpecificationLinesDto,
	ProjectSpecificationLineEntity,
	ReorderProjectSpecificationLineDto,
	UpdateProjectSpecificationLineDto,
	mapProjectSpecificationLine,
	projectSpecificationLineInclude,
} from './models';

@ApiTags('project-specification-lines')
@Controller()
export class ProjectSpecificationLinesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly s3Service: S3Service,
	) {}

	@HttpEndpoint({
		method: 'GET',
		summary: 'Опции',
		path: '/project-specification-lines/options',
		validate: {
			response: Type.Array(OptionsItemDto),
			request: [
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Number(),
				},
				{
					type: 'query',
					name: 'agreementId',
					schema: Type.Optional(Type.Number()),
				},
				{
					type: 'query',
					name: 'excludeIds',
					schema: t.Optional(
						t.Array(
							idType({
								description: 'Исключить строки с указанными идентификаторами',
							}),
							{
								uniqueItems: true,
								description: 'Массив идентификаторов строк для исключения',
							},
						),
					),
				},
			],
		},
	})
	async getProjectSpecificationLineOptions(
		projectId: number,
		agreementId?: number,
		excludeIds?: number[],
	) {
		const agreement = await this.prismaService.projectAgreement.findFirst({
			where: { id: agreementId },
			select: { number: true },
		});

		const lines = await this.prismaService.projectSpecificationLine.findMany({
			where: {
				projectId,
				id: excludeIds ? { notIn: excludeIds } : undefined,
			},
			include: {
				projectAgreementChanges: {
					include: {
						agreement: true,
					},
					where:
						agreementId && agreement
							? {
									agreement: {
										number: {
											lte: agreement.number,
										},
									},
								}
							: undefined,
				},
			},
		});
		const updatedLines = lines.map((line) => {
			const lastChange = line.projectAgreementChanges.sort((a, b) => {
				const numA = Number(a.agreement.number);
				const numB = Number(b.agreement.number);
				return numB - numA;
			})[0];

			return {
				value: line.id.toString(),
				content: lastChange?.value || line.value,
			};
		});
		return updatedLines;
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:projectId/specification-lines',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectSpecificationLineEntity),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getProjectSpecificationLines(projectId: number) {
		return this.prismaService.projectSpecificationLine
			.findMany({
				where: {
					projectId,
				},
				orderBy: { order: 'asc' },
				include: projectSpecificationLineInclude,
			})
			.then((projectSpecificationLines) =>
				projectSpecificationLines.map(mapProjectSpecificationLine),
			);
	}
	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:projectId/specification-lines/:id',
		summary: 'Поиск',

		validate: {
			response: {
				name: 'ProjectSpecificationLineEntity',
				schema: ProjectSpecificationLineEntity,
			},
			request: [idParam({ name: 'projectId' }), idParam()],
		},
	})
	async getProjectSpecificationLine(projectId: number, id: number) {
		return this.prismaService.projectSpecificationLine
			.findUniqueOrThrow({
				where: {
					projectId,
					id,
				},
				include: projectSpecificationLineInclude,
			})
			.then(mapProjectSpecificationLine);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/specification-lines',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectSpecificationLineEntity',
				schema: ProjectSpecificationLineEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectSpecificationLineDto',
					schema: CreateProjectSpecificationLineDto,
				},
			],
		},
	})
	async createProjectSpecificationLine(
		projectId: number,
		data: typeof CreateProjectSpecificationLineDto.static,
	) {
		return this.prismaService.projectSpecificationLine
			.create({
				data: { ...data, projectId },
				include: projectSpecificationLineInclude,
			})
			.then(mapProjectSpecificationLine);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/specification-lines/bulk',
		summary: 'Создать несколько',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectSpecificationLinesDto',
					schema: CreateProjectSpecificationLinesDto,
				},
			],
		},
	})
	async createProjectSpecificationLines(
		projectId: number,
		data: typeof CreateProjectSpecificationLinesDto.static,
	) {
		const maxLineOrderResult =
			await this.prismaService.projectSpecificationLine.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});
		const maxSectionOrderResult =
			await this.prismaService.projectSpecificationSection.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});

		const maxOrder =
			Math.max(
				maxLineOrderResult._max.order ?? 0,
				maxSectionOrderResult._max.order ?? 0,
			) + 1;
		const lines = Array.from({ length: data.count }, () => ({
			projectId,
			value: '',
		}));

		return this.prismaService.projectSpecificationLine.createManyAndReturn({
			data: lines.map((line, idx) => ({ ...line, order: maxOrder + idx })),
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/projects/:projectId/specification-lines/bulk',
		summary: 'Редактировать несколько',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'HandleProjectSpecificationLinesDto',
					schema: HandleProjectSpecificationLinesDto,
				},
			],
		},
	})
	async handleProjectSpecificationLines(
		projectId: number,
		{
			dataToCreate,
			dataToDelete,
			dataToUpdate,
		}: typeof HandleProjectSpecificationLinesDto.static,
	) {
		const maxLineOrderResult =
			await this.prismaService.projectSpecificationLine.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});
		const maxSectionOrderResult =
			await this.prismaService.projectSpecificationSection.aggregate({
				where: {
					projectId,
				},
				_max: {
					order: true,
				},
			});

		const maxOrder =
			Math.max(
				maxLineOrderResult._max.order ?? 0,
				maxSectionOrderResult._max.order ?? 0,
			) + 1;

		return this.prismaService.$transaction(async (tx) => {
			if (dataToDelete && dataToDelete.length > 0) {
				await tx.projectSpecificationLine.deleteMany({
					where: {
						projectId,
						id: { in: dataToDelete.map((item) => item.id) },
					},
				});
				const remainingLines = await tx.projectSpecificationLine.findMany({
					where: { projectId },
					orderBy: { order: 'asc' },
				});
				const remainingSections = await tx.projectSpecificationSection.findMany(
					{
						where: { projectId },
						orderBy: { order: 'asc' },
					},
				);

				await Promise.all(
					[
						...remainingLines.map((item) => ({ ...item, lineId: item.id })),
						...remainingSections.map((item) => ({
							...item,
							sectionId: item.id,
						})),
					]
						.sort((a, b) => a.order - b.order)
						.map((line, index) => {
							if ((line as { lineId?: number }).lineId) {
								return tx.projectSpecificationLine.update({
									where: { id: line.id },
									data: { order: index + 1 },
								});
							}
							if ((line as { sectionId?: number }).sectionId) {
								return tx.projectSpecificationSection.update({
									where: { id: line.id },
									data: { order: index + 1 },
								});
							}
						}),
				);
			}
			if (dataToUpdate && dataToUpdate.length > 0) {
				await Promise.all(
					dataToUpdate.map(({ id, value }) =>
						tx.projectSpecificationLine.update({
							where: { id },
							data: { value },
						}),
					),
				);
			}
			if (dataToCreate && dataToCreate.length > 0) {
				const orders = dataToCreate
					.map((item) => item.order)
					.filter((o): o is number => o !== undefined);
				if (orders.length > 0) {
					const minOrder = Math.min(...orders);
					const N = dataToCreate.length;

					await tx.projectSpecificationLine.updateMany({
						where: { projectId, order: { gte: minOrder } },
						data: { order: { increment: N } },
					});
					await tx.projectSpecificationSection.updateMany({
						where: { projectId, order: { gte: minOrder } },
						data: { order: { increment: N } },
					});
				}

				return tx.projectSpecificationLine.createManyAndReturn({
					data: dataToCreate.map((item, idx) => ({
						...item,
						projectId,
						order: item.order ?? maxOrder + idx,
					})),
				});
			}
		});
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/projects/:projectId/specification-lines/reorder',
		summary: 'Сортировать',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					schema: Type.Array(ReorderProjectSpecificationLineDto),
				},
			],
		},
	})
	async reorderProjectSpecificationLines(
		projectId: number,
		data: (typeof ReorderProjectSpecificationLineDto.static)[],
	) {
		return this.prismaService.$transaction(async (tx) => {
			return Promise.all(
				data.map(({ lineId, sectionId, order }) => {
					if (lineId) {
						return tx.projectSpecificationLine.update({
							where: { id: lineId, projectId },
							data: { order },
							include: projectSpecificationLineInclude,
						});
					}
					if (sectionId) {
						return tx.projectSpecificationSection.update({
							where: { id: sectionId, projectId },
							data: { order },
						});
					}
				}),
			);
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/specification-lines/import',
		summary: 'Импортировать',
		validate: {
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'query',
					name: 'storageObjectId',
					schema: Type.String(),
				},
			],
		},
	})
	async importSpecification(projectId: number, storageObjectId: string) {
		await this.prismaService.projectSpecificationLine.deleteMany({
			where: { projectId },
		});

		const s3Object = await this.s3Service.getFile(storageObjectId);

		if (!s3Object.Body) {
			throw new NotFoundException('File not found in S3');
		}

		const buffer = await s3Object.Body.transformToByteArray();

		const { value: extractedText } = await mammoth.extractRawText({
			buffer: Buffer.from(buffer),
		});

		const lines = extractedText
			.split('\n')
			.map((line) => line.trim())
			.filter((line) => line);

		const savedLines = await Promise.all(
			lines.map((line, index) =>
				this.prismaService.projectSpecificationLine.create({
					data: {
						projectId,
						value: line,
						order: index,
					},
				}),
			),
		);
		return savedLines;
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/specification-lines/export',
		summary: 'Экспортировать',
		validate: {
			response: {
				schema: StorageObjectEntity,
				name: 'StorageObjectEntity',
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async exportSpecification(projectId: number) {
		const lines = await this.prismaService.projectSpecificationLine.findMany({
			where: { projectId },
			include: { project: { select: { title: true } } },
			orderBy: { order: 'asc' },
		});
		const templatePath = path.resolve(
			process.cwd(),
			'public/templates/specification.docx',
		);
		const templateBuffer = fs.readFileSync(templatePath);

		const docx = await createReport({
			template: templateBuffer,
			cmdDelimiter: ['{', '}'],
			data: {
				lines: lines.map((line) => ({
					order: line.order + 1,
					value: line.value,
				})),
			},
		});
		const buffer = this.fixZipModifyDate(Buffer.from(docx));
		const file = this.toMulterFile(
			`ТЗ по проекту "${lines[0].project.title}"`,
			buffer,
		);
		return this.s3Service.uploadStorageObject(file);
	}
	fixZipModifyDate(buffer: Buffer): Buffer {
		const zip = new AdmZip(buffer);
		const entries = zip.getEntries();

		for (const entry of entries) {
			entry.header.time = new Date('2024-01-01T00:00:00Z');
		}

		return zip.toBuffer();
	}

	private toMulterFile(
		title: string,
		buffer: Buffer<ArrayBufferLike>,
	): Express.Multer.File {
		return {
			fieldname: 'file',
			originalname: `${title}.docx`,
			filename: `${title}.docx`,
			encoding: '7bit',
			mimetype:
				'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			size: buffer.length,
			buffer,
			stream: Readable.from(buffer),
			destination: '',
			path: '',
		};
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-specification-lines/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectSpecificationLineEntity',
				schema: ProjectSpecificationLineEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectSpecificationLineDto',
					schema: UpdateProjectSpecificationLineDto,
				},
			],
		},
	})
	async updateProjectSpecificationLine(
		id: number,
		data: typeof UpdateProjectSpecificationLineDto.static,
	) {
		return this.prismaService.projectSpecificationLine
			.update({ where: { id }, data, include: projectSpecificationLineInclude })
			.then(mapProjectSpecificationLine);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-specification-lines/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectSpecificationLineEntity',
				schema: ProjectSpecificationLineEntity,
			},
			request: [idParam({ name: 'id' })],
		},
	})
	async deleteProjectSpecificationLine(id: number) {
		return this.prismaService.projectSpecificationLine
			.delete({
				where: { id },
				include: projectSpecificationLineInclude,
			})
			.then(mapProjectSpecificationLine);
	}
}
