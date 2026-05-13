import type { TaskMemberRole } from './TaskMemberRole';

export type CreateTaskMemberDto = {
	/**
	 * @type string
	 */
	role: TaskMemberRole;
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	userId: number;
};
