import type { TaskOnEntity } from '../TaskOnEntity';
import type { TaskableEntity } from '../TaskableEntity';

export type CreateTaskEntityPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @type string
	 */
	entityType: TaskableEntity;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	taskId: number;
};
export type CreateTaskEntity200 = TaskOnEntity;
export type CreateTaskEntityMutationResponse = TaskOnEntity;
export type CreateTaskEntityMutation = {
	Response: CreateTaskEntityMutationResponse;
	PathParams: CreateTaskEntityPathParams;
};
