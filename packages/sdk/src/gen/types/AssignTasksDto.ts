import type { TaskableEntity } from './TaskableEntity';

export type AssignTasksDto = {
	/**
	 * @type string
	 */
	entityType: TaskableEntity;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @description Идентификаторы задач
	 * @type array
	 */
	ids: number[];
};
