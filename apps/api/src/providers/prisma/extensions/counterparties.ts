import { CounterpartyCategory, Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const counterpartiesExtension = Prisma.defineExtension({
	name: 'counterparties',
	model: {
		counterparty: {
			/**
			 * Получение списка опций контрагентов
			 */
			findOptions: async (options?: {
				// Идентификатор ресурса. Если указан, исключаются контрагенты, связанные с этим ресурсом.
				excludeWithResourceId?: number;
				// Идентификатор работы. Если указан, исключаются контрагенты, связанные с этой работой.
				excludeWithWorkId?: number;
				// Список категорий контрагентов для фильтрации.
				categories?: CounterpartyCategory[];
			}) => {
				const counterparties = await xPrisma.counterparty.findMany({
					where: {
						resources: options?.excludeWithResourceId
							? { none: { resourceId: options.excludeWithResourceId } }
							: undefined,
						works: options?.excludeWithWorkId
							? { none: { workId: options.excludeWithWorkId } }
							: undefined,
						categories:
							options?.categories && options.categories.length > 0
								? { hasSome: options.categories }
								: undefined,
					},
					orderBy: [{ title: 'asc' }],
					select: { id: true, title: true },
				});

				return counterparties.map((counterparty) => ({
					value: counterparty.id.toString(),
					content: counterparty.title,
				}));
			},
		},
	},
});
