import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ProjectAgreementOnSpecificationLineAction } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { createMany } from 'src/libs/prisma';
import { OptionsItemDto, idParam, idType } from 'src/libs/typebox';
import { FileEntity } from 'src/modules/v2/(storage)/files/files.models';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import { DocumentTemplatesService } from '../../../v3/document-templates/document-templates.service';
import {
	CreateProjectAgreementDto,
	ProjectAgreementEntity,
	UpdateProjectAgreementDto,
	mapProjectAgreement,
	projectAgreementInclude,
} from './models';

@ApiTags('project-agreements')
@Controller()
export class ProjectAgreementsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
		private readonly documentsService: DocumentTemplatesService,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/additional-agreements/options',
		summary: 'Опции',
		validate: {
			response: { schema: Type.Array(OptionsItemDto) },
			request: [
				{
					type: 'query',
					name: 'projectId',
					schema: Type.Optional(idType()),
				},
			],
		},
	})
	async getProjectAgreementsOptions(projectId?: number) {
		return this.prismaService.projectAgreement.findOptions({ projectId });
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/projects/:projectId/additional-agreements',
		summary: 'Список',
		validate: {
			response: {
				schema: Type.Array(ProjectAgreementEntity),
			},
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getProjectAgreements(projectId: number) {
		return this.prismaService.projectAgreement
			.findMany({
				where: { projectId },
				include: projectAgreementInclude,
			})
			.then((projectAgreements) => projectAgreements.map(mapProjectAgreement));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/project-additional-agreements/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ProjectAgreementEntity',
				schema: ProjectAgreementEntity,
			},
			request: [idParam()],
		},
	})
	async getProjectAgreement(id: number) {
		return this.prismaService.projectAgreement
			.findUniqueOrThrow({
				where: { id },
				include: projectAgreementInclude,
			})
			.then(mapProjectAgreement);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects/:projectId/additional-agreements',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectAgreementEntity',
				schema: ProjectAgreementEntity,
			},
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectAgreementDto',
					schema: CreateProjectAgreementDto,
				},
			],
		},
	})
	async createProjectAgreement(
		projectId: number,
		{
			payments,
			newItems,
			changedItems,
			...data
		}: typeof CreateProjectAgreementDto.static,
	) {
		return this.prismaService.$transaction(async (tx) => {
			const agreement = await tx.projectAgreement
				.create({
					data: {
						...data,
						projectId,
						planPayments: createMany(payments),
					},
					include: projectAgreementInclude,
				})
				.then(mapProjectAgreement);
			if (newItems) {
				const maxOrderResult =
					await this.prismaService.projectSpecificationLine.aggregate({
						where: {
							projectId,
						},
						_max: {
							order: true,
						},
					});

				const maxOrder = (maxOrderResult._max.order ?? 0) + 1;
				const createdItems =
					await tx.projectSpecificationLine.createManyAndReturn({
						data: newItems.map((item, idx) => ({
							value: '',
							order: maxOrder + idx,
							projectId,
						})),
					});
				await tx.projectAgreementOnSpecificationLine.createMany({
					data: createdItems.map((line, idx) => ({
						agreementId: agreement.id,
						lineId: line.id,
						value: newItems[idx].value,
						action: ProjectAgreementOnSpecificationLineAction.Added,
					})),
				});
			}
			if (changedItems) {
				await tx.projectAgreementOnSpecificationLine.createMany({
					data: changedItems.map(({ lineId, value }) => ({
						agreementId: agreement.id,
						lineId,
						value,
						action: ProjectAgreementOnSpecificationLineAction.Changed,
					})),
				});
			}

			return agreement;
		});
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/projects-additional-agreements/:id/documents/generate',
		summary: 'Генерировать',
		validate: {
			response: {
				name: 'FileEntity',
				schema: FileEntity,
			},
			// response: {
			// 	schema: Type.Array(
			// 		Type.Object({
			// 			title: Type.String(),
			// 			content: Type.Array(Type.Number()),
			// 		}),
			// 	),
			// },
			request: [idParam()],
		},
	})
	async generateProjectAgreementDocument(id: number) {
		return this.documentsService.generateProjectAdditionalAgreementTemplate(id);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/project-additional-agreements/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectAgreementEntity',
				schema: ProjectAgreementEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateProjectAgreementDto',
					schema: UpdateProjectAgreementDto,
				},
			],
		},
	})
	async updateProjectAgreement(
		id: number,
		data: typeof UpdateProjectAgreementDto.static,
	) {
		return this.prismaService.projectAgreement
			.update({
				where: { id },
				include: projectAgreementInclude,
				data,
			})
			.then(mapProjectAgreement);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/project-additional-agreements/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectAgreementEntity',
				schema: ProjectAgreementEntity,
			},
			request: [idParam()],
		},
	})
	async deleteProjectAgreement(id: number) {
		return this.prismaService.projectAgreement
			.delete({ where: { id }, include: projectAgreementInclude })
			.then(mapProjectAgreement);
	}
}
