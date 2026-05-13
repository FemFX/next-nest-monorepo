import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { idParam, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	ContactOnCounterpartyEntity,
	CreateContactOnCounterpartyDto,
	UpdateContactOnCounterpartyDto,
	contactOnCounterpartyInclude,
	mapContactOnCounterparty,
} from './counterparty-contacts.models';

@ApiTags('counterparty-contacts')
@Controller('/counterparties')
export class CounterpartyContactsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/:counterpartyId/contacts',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ContactOnCounterpartyEntity) },
			request: [idParam({ name: 'counterpartyId' })],
		},
	})
	async getCounterpartyContacts(counterpartyId: number) {
		return this.prismaService.contactOnCounterparty
			.findMany({
				where: { counterpartyId },
				include: contactOnCounterpartyInclude,
			})
			.then((contacts) => contacts.map(mapContactOnCounterparty));
	}

	@HttpEndpoint({
		method: 'GET',
		path: '/:counterpartyId/contacts/:contactId',
		summary: 'Найти',
		validate: {
			response: {
				name: 'ContactOnCounterpartyEntity',
				schema: ContactOnCounterpartyEntity,
			},
			request: [
				idParam({ name: 'counterpartyId' }),
				idParam({ name: 'contactId' }),
			],
		},
	})
	async getCounterpartyContact(counterpartyId: number, contactId: number) {
		return this.prismaService.contactOnCounterparty
			.findUniqueOrThrow({
				where: { counterpartyId_contactId: { counterpartyId, contactId } },
				include: contactOnCounterpartyInclude,
			})
			.then(mapContactOnCounterparty);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '/:counterpartyId/contacts',
		summary: 'Создать',
		validate: {
			response: {
				name: 'ContactOnCounterpartyEntity',
				schema: ContactOnCounterpartyEntity,
			},
			request: [
				idParam({ name: 'counterpartyId' }),
				{
					type: 'body',
					name: 'CreateContactOnCounterpartyDto',
					schema: CreateContactOnCounterpartyDto,
				},
			],
		},
	})
	async createCounterpartyContact(
		counterpartyId: number,
		data: typeof CreateContactOnCounterpartyDto.static,
	) {
		return this.prismaService.contactOnCounterparty
			.create({
				data: { ...data, counterpartyId },
				include: contactOnCounterpartyInclude,
			})
			.then(mapContactOnCounterparty);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: '/:counterpartyId/contacts/:contactId',
		summary: 'Обновить',
		validate: {
			response: {
				name: 'ContactOnCounterpartyEntity',
				schema: ContactOnCounterpartyEntity,
			},
			request: [
				idParam({ name: 'counterpartyId' }),
				idParam({ name: 'contactId' }),
				{
					type: 'body',
					name: 'UpdateContactOnCounterpartyDto',
					schema: UpdateContactOnCounterpartyDto,
				},
			],
		},
	})
	async updateCounterpartyContact(
		counterpartyId: number,
		contactId: number,
		data: typeof UpdateContactOnCounterpartyDto.static,
	) {
		return this.prismaService.contactOnCounterparty
			.update({
				where: { counterpartyId_contactId: { counterpartyId, contactId } },
				include: contactOnCounterpartyInclude,
				data,
			})
			.then(mapContactOnCounterparty);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: '/:counterpartyId/contacts/:contactId',
		summary: 'Удалить',
		validate: {
			response: {
				name: 'ContactOnCounterpartyEntity',
				schema: ContactOnCounterpartyEntity,
			},
			request: [
				idParam({ name: 'counterpartyId' }),
				idParam({ name: 'contactId' }),
			],
		},
	})
	async deleteCounterpartyContact(counterpartyId: number, contactId: number) {
		return this.prismaService.contactOnCounterparty
			.delete({
				where: { counterpartyId_contactId: { counterpartyId, contactId } },
				include: contactOnCounterpartyInclude,
			})
			.then(mapContactOnCounterparty);
	}
}
