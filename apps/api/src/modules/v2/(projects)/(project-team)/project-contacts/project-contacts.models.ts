import { Prisma } from '@prisma/client';

import { idType, t } from 'src/libs/typebox';
import {
	ContactEntity,
	contactInclude,
	mapContact,
} from 'src/modules/v2/(contacts)/contacts/contacts.models';

const properties = {
	projectId: idType({
		title: 'Идентификатор проекта',
		description: 'Идентификатор проекта',
	}),
	contact: ContactEntity,
	contactId: idType({
		title: 'Идентификатор контакта',
		description: 'Идентификатор контакта',
	}),
	comment: t.Nullable(t.String({ maxLength: 255 })),
	assignedAt: t.Date({
		format: 'date-time',
		description: 'Дата присоединения',
	}),
	updatedAt: t.Date({
		format: 'date-time',
		description: 'Дата последнего обновления',
	}),
};

export const projectContactInclude = {
	contact: {
		include: contactInclude,
	},
} satisfies Prisma.ProjectContactInclude;

export type ProjectContactEntityProps = Prisma.ProjectContactGetPayload<{
	include: typeof projectContactInclude;
}>;

export const ProjectContactEntity = t.Object({
	projectId: properties.projectId,
	contact: ContactEntity,
	contactId: properties.contactId,
	comment: properties.comment,
	assignedAt: properties.assignedAt,
	updatedAt: properties.updatedAt,
});

export function mapProjectContact({
	contact,
	...props
}: ProjectContactEntityProps) {
	return {
		...props,
		contact: mapContact(contact),
	};
}

export const CreateProjectContactDto = t.Object({
	contactId: properties.contactId,
	comment: t.Optional(properties.comment),
});

export const UpdateProjectContactDto = t.Partial(
	t.Object({
		comment: properties.comment,
	}),
);
