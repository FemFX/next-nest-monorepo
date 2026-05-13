import { Prisma, PrismaClient } from '@prisma/client';
import {
	mapWorkOption,
	workInclude,
} from 'src/modules/v2/(works)/works/works.models';

const xPrisma = new PrismaClient();

export const worksExtension = Prisma.defineExtension({
	name: 'works',
	model: {
		work: {
			/**
			 * Получение списка опцией работ
			 */
			findOptions: async (options?: {
				// Идентификатор этапа. Если указан, исключаются работы, связанные с этим этапом
				excludeWithStageId?: number;
			}) => {
				return xPrisma.work
					.findMany({
						where: {
							stages: options?.excludeWithStageId
								? { none: { stageId: options.excludeWithStageId } }
								: undefined,
						},
						include: workInclude,
						orderBy: [{ title: 'asc' }],
					})
					.then((works) => works.map(mapWorkOption));
			},
		},
	},
});
