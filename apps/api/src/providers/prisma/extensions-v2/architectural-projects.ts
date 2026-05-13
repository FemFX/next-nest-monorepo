import { Prisma, PrismaClient } from '@prisma/client';
import { architecturalProjectInclude } from 'src/modules/v1/architectural-projects/architectural-projects/entities/architectural-project.entity';

const xPrisma = new PrismaClient();

export const architecturalProjectsExtension = Prisma.defineExtension({
	name: 'architectural-projects',
	query: {
		architecturalProject: {
			async delete({ args, query }) {
				return xPrisma.$transaction(async (tx) => {
					const architecturalProject =
						await tx.architecturalProject.delete(args);
					await tx.folder.delete({
						where: { id: architecturalProject.folderId },
					});
					return architecturalProject;
				});
			},
		},
	},
	model: {
		architecturalProject: {
			/**
			 * Получение списка опций архитектурных проектов
			 */
			findOptions: async (options?: { excludeIds?: number[] }) => {
				return xPrisma.architecturalProject
					.findMany({
						where: options
							? {
									id: options.excludeIds
										? { notIn: options.excludeIds }
										: undefined,
								}
							: undefined,
						orderBy: { title: 'asc' },
						select: { id: true, title: true },
					})
					.then((projects) =>
						projects.map((project) => ({
							value: project.id.toString(),
							content: project.title,
						})),
					);
			},
			/**
			 * Обновление порядка архитектурных проектов
			 */
			reorder: async (data: { projectId: number; order: number }[]) => {
				return xPrisma.$transaction(async (tx) =>
					Promise.all(
						data.map(({ projectId, order }) =>
							tx.architecturalProject.update({
								where: { id: projectId },
								data: { order },
								include: architecturalProjectInclude,
							}),
						),
					),
				);
			},
		},
	},
});
