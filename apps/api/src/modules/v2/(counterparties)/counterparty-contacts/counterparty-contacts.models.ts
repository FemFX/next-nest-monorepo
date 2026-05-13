import { Prisma } from '@prisma/client';

import { idType, t } from 'src/libs/typebox';
import {
	ContactEntity,
	contactInclude,
	mapContact,
} from '../../(contacts)/contacts/contacts.models';

const properties = {
	counterpartyId: idType({
		title: 'Идентификатор контрагента',
		description: 'Идентификатор контрагента',
	}),
	comment: t.Nullable(
		t.String({
			description: 'Комментарий',
			examples: ['Менеджер по продажам'],
			maxLength: 255,
		}),
	),
	contact: ContactEntity,
	contactId: idType({
		title: 'Идентификатор контакта',
		description: 'Идентификатор контакта',
	}),
};

export const contactOnCounterpartyInclude = {
	contact: {
		include: contactInclude,
	},
} satisfies Prisma.ContactOnCounterpartyInclude;

export type ContactOnCounterpartyProps =
	Prisma.ContactOnCounterpartyGetPayload<{
		include: typeof contactOnCounterpartyInclude;
	}>;

export const ContactOnCounterpartyEntity = t.Object({
	counterpartyId: properties.counterpartyId,
	comment: properties.comment,
	contact: properties.contact,
	contactId: properties.contactId,
});

export function mapContactOnCounterparty({
	contact,
	...props
}: ContactOnCounterpartyProps): typeof ContactOnCounterpartyEntity.static {
	return {
		...props,
		contact: mapContact(contact),
	};
}

export const CreateContactOnCounterpartyDto = t.Object({
	contactId: properties.contactId,
	comment: t.Optional(properties.comment),
});

export const UpdateContactOnCounterpartyDto = t.Partial(
	t.Object({
		comment: properties.comment,
	}),
);
