import { ContactType, Gender, MaritalStatus, Prisma } from '@prisma/client';

import { BaseEntity, idType, t } from 'src/libs/typebox';
import {
	ContactSocialNetworkEntity,
	CreateContactSocialNetworkDto,
	mapContactSocialNetwork,
} from '../contact-social-networks/contact-social-networks.models';
import { getContactFullName } from './utils/get-contact-full-name';
import { getContactInitials } from './utils/get-contact-initials';
import { getContactTitle } from './utils/get-contact-title';

const properties = {
	types: t.Array(t.Reference<ContactType>('ContactType'), {
		description: 'Типы',
	}),
	title: t.String({ description: 'Название', readOnly: true }),
	surname: t.String({
		description: 'Фамилия',
		examples: ['Иванов'],
		maxLength: 255,
		// default: '',
	}),
	name: t.String({
		description: 'Имя',
		examples: ['Иван'],
		maxLength: 255,
		// default: '',
	}),
	patronymic: t.String({
		description: 'Отчество',
		examples: ['Иванович'],
		maxLength: 255,
		// default: '',
	}),
	fullName: t.String({
		description: 'Полное имя',
		examples: ['Иванов Иван Иванович'],
		readOnly: true,
	}),
	initials: t.String({
		description: 'Инициалы',
		examples: ['Иванов И. И.'],
		readOnly: true,
	}),
	clarification: t.String({
		description: 'Уточнение',
		examples: ['Будет скоро подписывать договор'],
		maxLength: 255,
		// default: '',
	}),
	gender: t.Reference<Gender>('Gender', {
		description: 'Пол',
		// default: Gender.Ambiguous,
	}),
	maritalStatus: t.Reference<MaritalStatus>('MaritalStatus', {
		description: 'Семейное положение',
		// default: MaritalStatus.NotReported,
	}),
	birthday: t.Nullable(
		t.Date({
			description: 'День рождения',
		}),
	),
	email: t.Nullable(t.String({ description: 'Email' })),
	phone: t.Nullable(t.String({ description: 'Номер телефона' })),
	notes: t.Nullable(t.String({ description: 'Заметки', maxLength: 5000 })),
	userId: t.Nullable(
		idType({
			title: 'Идентификатор пользователя',
			description: 'Идентификатор пользователя',
		}),
	),
	socialNetworks: t.Array(ContactSocialNetworkEntity, {
		description: 'Социальные сети',
	}),
};

export const contactInclude = {
	user: { select: { id: true } },
	socialNetworks: true,
} satisfies Prisma.ContactInclude;

export type ContactEntityProps = Prisma.ContactGetPayload<{
	include: typeof contactInclude;
}>;

export const ContactEntity = t.Composite([
	BaseEntity,
	t.Object({
		types: properties.types,
		title: properties.title,
		surname: properties.surname,
		name: properties.name,
		patronymic: properties.patronymic,
		fullName: properties.fullName,
		initials: properties.initials,
		clarification: properties.clarification,
		gender: properties.gender,
		maritalStatus: properties.maritalStatus,
		birthday: properties.birthday,
		email: properties.email,
		phone: properties.phone,
		notes: properties.notes,
		userId: properties.userId,
		socialNetworks: properties.socialNetworks,
	}),
]);

export function mapContact(
	props: ContactEntityProps,
): typeof ContactEntity.static {
	const fullName = getContactFullName(props);
	const initials = getContactInitials(props);
	const title = getContactTitle(fullName, props.clarification);

	return {
		...props,
		userId: props.user?.id ?? null,
		fullName,
		initials,
		title,
		socialNetworks: props.socialNetworks.map(mapContactSocialNetwork),
	};
}

export const CreateContactDto = t.Object({
	types: t.Optional(properties.types),
	surname: t.Optional(properties.surname),
	name: properties.name,
	patronymic: t.Optional(properties.patronymic),
	clarification: t.Optional(properties.clarification),
	gender: t.Optional(properties.gender),
	maritalStatus: t.Optional(properties.maritalStatus),
	birthday: t.Optional(properties.birthday),
	email: t.Optional(properties.email),
	phone: t.Optional(properties.phone),
	notes: t.Optional(properties.notes),
	userId: t.Optional(properties.userId),
	socialNetworks: t.Optional(t.Array(CreateContactSocialNetworkDto)),
});

export const UpdateContactDto = t.Partial(
	t.Object({
		types: properties.types,
		surname: properties.surname,
		name: properties.name,
		patronymic: properties.patronymic,
		clarification: properties.clarification,
		gender: properties.gender,
		maritalStatus: properties.maritalStatus,
		birthday: properties.birthday,
		email: properties.email,
		phone: properties.phone,
		notes: properties.notes,
		userId: properties.userId,
		socialNetworks: t.Array(CreateContactSocialNetworkDto),
	}),
);
