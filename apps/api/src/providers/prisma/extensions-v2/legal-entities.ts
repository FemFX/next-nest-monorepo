import { Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const legalEntitiesExtension = Prisma.defineExtension({
	name: 'legal-entities',
	model: {
		companyLegalEntity: {
			/**
			 * Получение списка опций юридических лиц компании
			 */
			findOptions: async () => {
				return xPrisma.companyLegalEntity
					.findMany({
						orderBy: { title: 'asc' },
						select: { id: true, title: true },
					})
					.then((legalEntities) =>
						legalEntities.map((legalEntity) => ({
							value: legalEntity.id.toString(),
							content: legalEntity.title,
						})),
					);
			},
		},
	},
});
