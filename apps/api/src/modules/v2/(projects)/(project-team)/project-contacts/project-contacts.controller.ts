import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	CreateProjectContactDto,
	ProjectContactEntity,
	UpdateProjectContactDto,
	mapProjectContact,
	projectContactInclude,
} from './project-contacts.models';

@ApiTags('project-contacts')
@Controller('/projects')
export class ProjectContactsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/contacts',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ProjectContactEntity) },
			request: [idParam({ name: 'projectId' })],
		},
	})
	async getProjectContacts(projectId: number) {
		return this.prismaService.projectContact
			.findMany({ where: { projectId }, include: projectContactInclude })
			.then((projectContacts) => projectContacts.map(mapProjectContact));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:projectId/contacts/:contactId',
		summary: 'Найти',
		validate: {
			response: { name: 'ProjectContactEntity', schema: ProjectContactEntity },
			request: [idParam({ name: 'projectId' }), idParam({ name: 'contactId' })],
		},
	})
	async getProjectContact(projectId: number, contactId: number) {
		return this.prismaService.projectContact
			.findUniqueOrThrow({
				where: { contactId_projectId: { contactId, projectId } },
				include: projectContactInclude,
			})
			.then(mapProjectContact);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:projectId/contacts',
		summary: 'Создать',
		validate: {
			response: { name: 'ProjectContactEntity', schema: ProjectContactEntity },
			request: [
				idParam({ name: 'projectId' }),
				{
					type: 'body',
					name: 'CreateProjectContactDto',
					schema: CreateProjectContactDto,
				},
			],
		},
	})
	async createProjectContacts(
		projectId: number,
		data: typeof CreateProjectContactDto.static,
	) {
		return this.prismaService.projectContact
			.create({ data: { ...data, projectId }, include: projectContactInclude })
			.then(mapProjectContact);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:projectId/contacts/:contactId',
		summary: 'Обновить',
		validate: {
			response: { name: 'ProjectContactEntity', schema: ProjectContactEntity },
			request: [
				idParam({ name: 'projectId' }),
				idParam({ name: 'contactId' }),
				{
					type: 'body',
					name: 'UpdateProjectContactDto',
					schema: UpdateProjectContactDto,
				},
			],
		},
	})
	async updateProjectContact(
		projectId: number,
		contactId: number,
		data: typeof UpdateProjectContactDto.static,
	) {
		return this.prismaService.projectContact
			.update({
				where: { contactId_projectId: { contactId, projectId } },
				include: projectContactInclude,
				data,
			})
			.then(mapProjectContact);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:projectId/contacts/:contactId',
		summary: 'Удалить',
		validate: {
			response: { name: 'ProjectContactEntity', schema: ProjectContactEntity },
			request: [idParam({ name: 'projectId' }), idParam({ name: 'contactId' })],
		},
	})
	async deleteProjectContact(projectId: number, contactId: number) {
		return this.prismaService.projectContact
			.delete({
				where: { contactId_projectId: { contactId, projectId } },
				include: projectContactInclude,
			})
			.then(mapProjectContact);
	}
}
