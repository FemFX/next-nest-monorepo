import { Prisma, PrismaClient } from '@prisma/client';
import { getContactFullName } from '../../../modules/v2/(contacts)/contacts/utils/get-contact-full-name';
import { getContactTitle } from '../../../modules/v2/(contacts)/contacts/utils/get-contact-title';

const xPrisma = new PrismaClient();

export const contactsExtension = Prisma.defineExtension({
	name: 'contacts',
	model: {
		contact: {
			/**
			 * Получение списка опций контактов
			 */
			findOptions: async (options?: {
				// Флаг, если указан, исключаются контакты к которым привязан пользователь.
				unassociatedWithUserOnly?: boolean;
				// Идентификатор задачи. Если указан, исключаются контакты, связанные с этой задачей
				excludeWithTaskId?: number;
				// Идентификатор контрагента. Если указан, исключаются контакты, связанные с этим контрагентом
				excludeWithCounterpartyId?: number;
			}) => {
				const contacts = await xPrisma.contact.findMany({
					orderBy: { id: 'desc' },
					where: {
						user: options?.unassociatedWithUserOnly ? null : undefined,
						tasks: options?.excludeWithTaskId
							? { none: { taskId: options.excludeWithTaskId } }
							: undefined,
						counterparties: options?.excludeWithCounterpartyId
							? { none: { counterpartyId: options.excludeWithCounterpartyId } }
							: undefined,
					},
					select: {
						id: true,
						clarification: true,
						name: true,
						surname: true,
						patronymic: true,
					},
				});

				return contacts.map((contact) => ({
					value: contact.id.toString(),
					content: getContactTitle(
						getContactFullName(contact),
						contact.clarification,
					),
				}));
			},
		},
	},
});
