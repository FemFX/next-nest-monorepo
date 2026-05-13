import { Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const projectReportsExtension = Prisma.defineExtension({
	name: 'projectReports',
	model: {
		projectReport: {
			/**
			 * Получение списка опций отчетов проекта
			 */
			findOptions: async (options: {
				// Идентификатор проекта. Если указан возвращаются этапы связанные с проектом
				projectId?: number;
			}) => {
				return xPrisma.projectReport
					.findMany({
						where: { ...options },
						select: { id: true, title: true },
						orderBy: [{ id: 'asc' }],
					})
					.then((projectReports) =>
						projectReports.map((projectReport) => ({
							value: projectReport.id.toString(),
							content: projectReport.title,
						})),
					);
			},
		},
	},
});
