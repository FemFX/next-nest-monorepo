import type { TaskStatus } from './TaskStatus';
import type { TaskableEntity } from './TaskableEntity';

export type ReorderTasksDto = {
	/**
	 * @type array
	 */
	data: {
		/**
		 * @description Id задачи
		 * @type number
		 */
		taskId: number;
		/**
		 * @description Сортировка
		 * @type number
		 */
		order: number;
		/**
		 * @type string
		 */
		status: TaskStatus;
	}[];
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	entityId?: number;
	/**
	 * @type string | undefined
	 */
	entityType?: TaskableEntity;
};
