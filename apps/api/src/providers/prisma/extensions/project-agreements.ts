import { Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const projectAgreementsExtension = Prisma.defineExtension({
	name: 'projectAgreements',
	model: {
		projectAgreement: {
			/**
			 * Получение списка опций доп. соглашений проекта
			 */
			findOptions: async (options: {
				// Идентификатор проекта. Если указан возвращаются этапы связанные с проектом
				projectId?: number;
			}) => {
				return xPrisma.projectAgreement
					.findMany({
						where: { ...options },
						select: { id: true, title: true },
						orderBy: [{ id: 'asc' }],
					})
					.then((agreements) =>
						agreements.map((agreement) => ({
							value: agreement.id.toString(),
							content: agreement.title,
						})),
					);
			},
		},
	},
});
