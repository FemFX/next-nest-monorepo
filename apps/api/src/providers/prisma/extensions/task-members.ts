import { Prisma, PrismaClient } from '@prisma/client';
import {
	UpdateTaskMembersDto,
	taskMemberInclude,
} from 'src/modules/v1/tasks/task-members/models';

const xPrisma = new PrismaClient();

export const taskMembersExtension = Prisma.defineExtension({
	name: 'task-members',
	model: {
		taskMember: {
			/**
			 * Массовое обновление данных участника задач
			 */
			bulkUpdate: async ({
				// Массив идентификаторов задач, участника которых необходимо обновить
				taskIds,
				// Идентификатор пользователя, данные которого нужно обновить
				userId,
				data: {
					// Новая роль участников
					role,
				},
			}: typeof UpdateTaskMembersDto.static) => {
				return xPrisma.$transaction(async (tx) => {
					await tx.taskMember.updateMany({
						where: { taskId: { in: taskIds }, userId },
						data: { role },
					});
					return tx.taskMember.findMany({
						where: { taskId: { in: taskIds }, userId },
						include: taskMemberInclude,
					});
				});
			},
		},
	},
});
