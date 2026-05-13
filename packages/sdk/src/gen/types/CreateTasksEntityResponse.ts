import type { TaskableEntity } from './TaskableEntity';

export type CreateTasksEntityResponse = {
	/**
	 * @description Идентификатор связи задачи и сущности
	 * @type number
	 */
	taskId: number;
	/**
	 * @type string
	 */
	entityType: TaskableEntity;
	/**
	 * @description Идентификатор связанной сущности
	 * @type number
	 */
	entityId: number;
	/**
	 * @description Заголовок связанной сущности
	 * @type string
	 */
	entityTitle: string;
	/**
	 * @description Порядковый номер связи
	 * @type number
	 */
	order: number;
}[];
