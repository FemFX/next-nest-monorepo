import type { TaskableEntity } from './TaskableEntity';

export type CreateTaskRelationDto = {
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
	 * @description Сортировка
	 * @type number | undefined
	 */
	order?: number;
};
