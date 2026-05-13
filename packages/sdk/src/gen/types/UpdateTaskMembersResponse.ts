import type { TaskMemberRole } from './TaskMemberRole';

export type UpdateTaskMembersResponse = {
	/**
	 * @type string
	 */
	role: TaskMemberRole;
	/**
	 * @description Уникальный идентификатор задачи
	 * @type number
	 */
	taskId: number;
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	userId: number;
	/**
	 * @description Дата присоединения
	 * @type unknown, date-time
	 */
	assignedAt: Date | Date | number | Date;
	/**
	 * @description Дата последнего обновления
	 * @type unknown, date-time
	 */
	updatedAt: Date | Date | number | Date;
}[];
