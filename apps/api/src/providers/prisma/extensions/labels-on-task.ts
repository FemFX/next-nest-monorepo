import { Prisma, PrismaClient } from '@prisma/client';

const xPrisma = new PrismaClient();

export const labelsOnTasksExtension = Prisma.defineExtension({
	name: 'labels-on-tasks',
	model: {
		labelOnTask: {
			set: async (taskId: number, labelIds: number[]) => {
				return xPrisma.$transaction(async (tx) => {
					await tx.labelOnTask.deleteMany({
						where: { taskId },
					});
					await tx.labelOnTask.createMany({
						data: labelIds.map((labelId) => ({ labelId, taskId })),
					});
				});
			},
		},
	},
});
