import type { TaskMemberRole } from './TaskMemberRole';

export type UpdateTaskMembersDto = {
	/**
	 * @type object
	 */
	data: {
		/**
		 * @type string | undefined
		 */
		role?: TaskMemberRole;
	};
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	userId: number;
	/**
	 * @description Массив уникальных идентификаторов задач
	 * @type array
	 */
	taskIds: number[];
};
