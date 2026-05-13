import { Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const unitMeasuresExtension = Prisma.defineExtension({
	name: 'unit-measures',
	model: {
		unitMeasure: {
			/**
			 * Получение списка опций единиц измерения
			 */
			findOptions: async () => {
				return xPrisma.unitMeasure
					.findMany({
						select: { id: true, title: true },
						orderBy: [{ title: 'asc' }],
					})
					.then((unitMeasures) =>
						unitMeasures.map((unitMeasure) => ({
							value: unitMeasure.id.toString(),
							content: unitMeasure.title,
						})),
					);
			},
		},
	},
});
