import { Prisma, PrismaClient } from '@prisma/client';
import {
	ProjectStageEntity,
	mapProjectStage,
	projectStageInclude,
} from 'src/modules/v1/projects/project-stages/models';

const xPrisma = new PrismaClient();

export const projectStagesExtension = Prisma.defineExtension({
	name: 'projectStages',
	model: {
		projectStage: {
			/**
			 * Получение списка опций этапов проекта
			 */
			findOptions: async (options: {
				// Идентификатор проекта. Если указан возвращаются этапы связанные с проектом
				projectId?: number;
			}) => {
				return xPrisma.projectStage
					.findMany({
						where: { isCanceled: false, ...options },
						select: { id: true, stage: { select: { title: true } } },
						orderBy: [{ order: 'asc' }, { id: 'asc' }],
					})
					.then((projectStages) =>
						projectStages.map((projectStage) => ({
							value: projectStage.id.toString(),
							content: projectStage.stage.title,
						})),
					);
			},
			// TODO: delete, move inline
			deleteWithFolder: async (
				id: number,
			): Promise<typeof ProjectStageEntity.static> => {
				return xPrisma.$transaction(async (tx) => {
					return await tx.projectStage
						.delete({
							where: { id },
							include: projectStageInclude,
						})
						.then(mapProjectStage);
				});
			},
		},
	},
});
