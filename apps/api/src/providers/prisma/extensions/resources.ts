import { Prisma, PrismaClient } from '@prisma/client';
import {
	mapResourceOption,
	resourceInclude,
} from 'src/modules/v2/(resources)/resources/resources.models';

const xPrisma = new PrismaClient();

export const resourcesExtension = Prisma.defineExtension({
	name: 'resources',
	model: {
		resource: {
			/**
			 * Получение списка опций ресурсов
			 */
			findOptions: async (options?: {
				// Идентификатор работы для исключения связанных ресурсов
				excludeWithWorkId?: number;
			}) => {
				return xPrisma.resource
					.findMany({
						where: {
							works: options?.excludeWithWorkId
								? { none: { workId: options.excludeWithWorkId } }
								: undefined,
						},
						include: resourceInclude,
						orderBy: [{ title: 'asc' }],
					})
					.then((resources) => resources.map(mapResourceOption));
			},
		},
	},
});
