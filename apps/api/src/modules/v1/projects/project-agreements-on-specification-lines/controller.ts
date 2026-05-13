import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Type } from '@sinclair/typebox';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';

import { HttpEndpoint } from 'nestjs-typebox';
import { idParam } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';

import {
	CreateProjectAgreementOnSpecificationLineDto,
	ProjectAgreementOnSpecificationLineEntity,
	UpdateProjectAgreementOnSpecificationLineDto,
	mapProjectAgreementOnSpecificationLine,
	projectAgreementOnSpecificationLineInclude,
} from './models';

@ApiTags('project-agreements-on-specification-lines')
@Controller('project-agreements')
export class ProjectAgreementOnSpecificationLinesController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:agreementId/specification-lines',
		summary: 'Список',

		validate: {
			response: {
				schema: Type.Array(ProjectAgreementOnSpecificationLineEntity),
			},
			request: [idParam({ name: 'agreementId' })],
		},
	})
	async getProjectAgreementOnSpecificationLines(agreementId: number) {
		return this.prismaService.projectAgreementOnSpecificationLine
			.findMany({
				where: {
					agreementId,
				},

				include: projectAgreementOnSpecificationLineInclude,
			})
			.then((projectAgreementOnSpecificationLines) =>
				projectAgreementOnSpecificationLines.map(
					mapProjectAgreementOnSpecificationLine,
				),
			);
	}
	@HttpEndpoint({
		method: 'GET',
		path: '/:agreementId/specification-lines/:lineId',
		summary: 'Поиск',

		validate: {
			response: {
				name: 'ProjectAgreementOnSpecificationLineEntity',
				schema: ProjectAgreementOnSpecificationLineEntity,
			},
			request: [idParam({ name: 'agreementId' }), idParam({ name: 'lineId' })],
		},
	})
	async getProjectAgreementOnSpecificationLine(
		agreementId: number,
		lineId: number,
	) {
		return this.prismaService.projectAgreementOnSpecificationLine
			.findUniqueOrThrow({
				where: {
					lineId_agreementId: {
						agreementId,
						lineId,
					},
				},
				include: projectAgreementOnSpecificationLineInclude,
			})
			.then(mapProjectAgreementOnSpecificationLine);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:agreementId/specification-lines',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ProjectAgreementOnSpecificationLineEntity',
				schema: ProjectAgreementOnSpecificationLineEntity,
			},
			request: [
				idParam({ name: 'agreementId' }),
				{
					type: 'body',
					name: 'CreateProjectAgreementOnSpecificationLineDto',
					schema: CreateProjectAgreementOnSpecificationLineDto,
				},
			],
		},
	})
	async createProjectAgreementOnSpecificationLine(
		agreementId: number,
		data: typeof CreateProjectAgreementOnSpecificationLineDto.static,
	) {
		return this.prismaService.projectAgreementOnSpecificationLine
			.create({
				data: { ...data, agreementId },
				include: projectAgreementOnSpecificationLineInclude,
			})
			.then(mapProjectAgreementOnSpecificationLine);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:agreementId/specification-lines/:lineId',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ProjectAgreementOnSpecificationLineEntity',
				schema: ProjectAgreementOnSpecificationLineEntity,
			},
			request: [
				idParam({ name: 'agreementId' }),
				idParam({ name: 'lineId' }),
				{
					type: 'body',
					name: 'UpdateProjectAgreementOnSpecificationLineDto',
					schema: UpdateProjectAgreementOnSpecificationLineDto,
				},
			],
		},
	})
	async updateProjectAgreementOnSpecificationLine(
		agreementId: number,
		lineId: number,
		data: typeof UpdateProjectAgreementOnSpecificationLineDto.static,
	) {
		return this.prismaService.projectAgreementOnSpecificationLine
			.update({
				where: { lineId_agreementId: { lineId, agreementId } },
				data,
				include: projectAgreementOnSpecificationLineInclude,
			})
			.then(mapProjectAgreementOnSpecificationLine);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:agreementId/specification-lines/:lineId',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ProjectAgreementOnSpecificationLineEntity',
				schema: ProjectAgreementOnSpecificationLineEntity,
			},
			request: [idParam({ name: 'agreementId' }), idParam({ name: 'lineId' })],
		},
	})
	async deleteProjectAgreementOnSpecificationLine(
		agreementId: number,
		lineId: number,
	) {
		return this.prismaService.projectAgreementOnSpecificationLine
			.delete({
				where: { lineId_agreementId: { lineId, agreementId } },
				include: projectAgreementOnSpecificationLineInclude,
			})
			.then(mapProjectAgreementOnSpecificationLine);
	}
}
