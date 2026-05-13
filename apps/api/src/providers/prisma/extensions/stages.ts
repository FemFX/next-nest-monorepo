import { Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const stagesExtension = Prisma.defineExtension({
	name: 'stages',
	model: {
		stage: {
			/**
			 * Получение списка опций этапов
			 */
			findOptions: async () => {
				return xPrisma.stage
					.findMany({
						select: { id: true, title: true },
						orderBy: [{ title: 'asc' }],
					})
					.then((stages) =>
						stages.map((stage) => ({
							value: stage.id.toString(),
							content: stage.title,
						})),
					);
			},
		},
	},
});
