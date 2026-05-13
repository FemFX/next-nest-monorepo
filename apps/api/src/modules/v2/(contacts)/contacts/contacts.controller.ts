import { Controller, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { Gender } from '@prisma/client';
import { ENHANCED_PRISMA } from '@zenstackhq/server/nestjs';
import { HttpEndpoint } from 'nestjs-typebox';
import { connectOrDisconnect, createMany } from 'src/libs/prisma';
import { OptionsItemDto, idParam, idType, t } from 'src/libs/typebox';
import { type EnhancedPrismaClient } from 'src/providers/prisma/prisma';
import {
	ContactEntity,
	CreateContactDto,
	UpdateContactDto,
	contactInclude,
	mapContact,
} from './contacts.models';
import { detectGender } from './utils/detect-gender';

@ApiTags('contacts')
@Controller('contacts')
export class ContactsController {
	constructor(
		@Inject(ENHANCED_PRISMA)
		private readonly prismaService: EnhancedPrismaClient,
	) {}

	@HttpEndpoint({
		method: 'GET',
		path: '/options',
		summary: 'Опции',
		validate: {
			response: { schema: t.Array(OptionsItemDto) },
			request: [
				{
					type: 'query',
					name: 'unassociatedWithUserOnly',
					schema: t.Optional(t.Boolean()),
				},
				{
					type: 'query',
					name: 'excludeWithTaskId',
					schema: t.Optional(idType()),
				},
				{
					type: 'query',
					name: 'excludeWithCounterpartyId',
					schema: t.Optional(idType()),
				},
			],
		},
	})
	async getContactsOptions(
		unassociatedWithUserOnly?: boolean,
		excludeWithTaskId?: number,
		excludeWithCounterpartyId?: number,
	) {
		return this.prismaService.contact.findOptions({
			unassociatedWithUserOnly,
			excludeWithTaskId,
			excludeWithCounterpartyId,
		});
	}

	@HttpEndpoint({
		method: 'GET',
		path: '',
		summary: 'Список',
		validate: {
			response: { schema: t.Array(ContactEntity) },
		},
	})
	async getContacts() {
		return this.prismaService.contact
			.findMany({ orderBy: { id: 'desc' }, include: contactInclude })
			.then((contacts) => contacts.map(mapContact));
	}

	@HttpEndpoint({
		method: 'GET',
		path: ':id',
		summary: 'Найти',
		validate: {
			response: { name: 'ContactEntity', schema: ContactEntity },
			request: [idParam()],
		},
	})
	async getContact(id: number) {
		return this.prismaService.contact
			.findUniqueOrThrow({ where: { id }, include: contactInclude })
			.then(mapContact);
	}

	@HttpEndpoint({
		method: 'POST',
		path: '',
		summary: 'Создать',
		validate: {
			response: { name: 'ContactEntity', schema: ContactEntity },
			request: [
				{ type: 'body', name: 'CreateContactDto', schema: CreateContactDto },
			],
		},
	})
	async createContact({
		socialNetworks,
		...data
	}: typeof CreateContactDto.static) {
		if (!data.gender || data.gender === Gender.Ambiguous) {
			data.gender = detectGender(data);
		}

		return this.prismaService.contact
			.create({
				data: {
					...data,
					socialNetworks: createMany(socialNetworks),
				},
				include: contactInclude,
			})
			.then(mapContact);
	}

	@HttpEndpoint({
		method: 'PATCH',
		path: ':id',
		summary: 'Обновить',
		validate: {
			response: { name: 'ContactEntity', schema: ContactEntity },
			request: [
				idParam(),
				{ type: 'body', name: 'UpdateContactDto', schema: UpdateContactDto },
			],
		},
	})
	async updateContact(
		id: number,
		{ socialNetworks, userId, ...data }: typeof UpdateContactDto.static,
	) {
		return this.prismaService.contact
			.update({
				where: { id },
				data: {
					...data,
					user: connectOrDisconnect(userId),
					// TODO
					socialNetworks: socialNetworks
						? { deleteMany: {}, create: socialNetworks }
						: undefined,
				},
				include: contactInclude,
			})
			.then(mapContact);
	}

	@HttpEndpoint({
		method: 'DELETE',
		path: ':id',
		summary: 'Удалить',
		validate: {
			response: { name: 'ContactEntity', schema: ContactEntity },
			request: [idParam()],
		},
	})
	async deleteContact(id: number) {
		return this.prismaService.contact
			.delete({ where: { id }, include: contactInclude })
			.then(mapContact);
	}
}
