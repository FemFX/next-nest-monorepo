import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	ContactSocialNetworkEntity,
	CreateContactSocialNetworkDto,
	UpdateContactSocialNetworkDto,
	mapContactSocialNetwork,
} from './contact-social-networks.models';

@ApiTags('contact-social-networks')
@Controller()
export class ContactSocialNetworksController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/contacts/:id/social-networks',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ContactSocialNetworkEntity) },
			request: [idParam()],
		},
	})
	async getContactSocialNetworks(id: number) {
		return this.prismaService.contactSocialNetwork
			.findMany({ where: { contactId: id }, orderBy: { id: 'desc' } })
			.then((socialNetworks) => socialNetworks.map(mapContactSocialNetwork));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/contact-social-networks/:id',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ContactSocialNetworkEntity',
				schema: ContactSocialNetworkEntity,
			},
			request: [idParam()],
		},
	})
	async getContactSocialNetwork(id: number) {
		return this.prismaService.contactSocialNetwork
			.findUniqueOrThrow({ where: { id } })
			.then(mapContactSocialNetwork);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/contacts/:id/social-networks',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ContactSocialNetworkEntity',
				schema: ContactSocialNetworkEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'CreateContactSocialNetworkDto',
					schema: CreateContactSocialNetworkDto,
				},
			],
		},
	})
	async createContactSocialNetwork(
		id: number,
		data: typeof CreateContactSocialNetworkDto.static,
	) {
		return this.prismaService.contactSocialNetwork
			.create({ data: { ...data, contactId: id } })
			.then(mapContactSocialNetwork);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/contact-social-networks/:id',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ContactSocialNetworkEntity',
				schema: ContactSocialNetworkEntity,
			},
			request: [
				idParam(),
				{
					type: 'body',
					name: 'UpdateContactSocialNetworkDto',
					schema: UpdateContactSocialNetworkDto,
				},
			],
		},
	})
	async updateContactSocialNetwork(
		id: number,
		data: typeof UpdateContactSocialNetworkDto.static,
	) {
		return this.prismaService.contactSocialNetwork
			.update({ where: { id }, data })
			.then(mapContactSocialNetwork);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/contact-social-networks/:id',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ContactSocialNetworkEntity',
				schema: ContactSocialNetworkEntity,
			},
			request: [idParam()],
		},
	})
	async deleteContactSocialNetwork(id: number) {
		return this.prismaService.contactSocialNetwork
			.delete({ where: { id } })
			.then(mapContactSocialNetwork);
	}
}
