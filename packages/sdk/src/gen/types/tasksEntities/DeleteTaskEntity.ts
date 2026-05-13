import type { TaskableEntity } from '../TaskableEntity';

export type DeleteTaskEntityPathParams = {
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
export type DeleteTaskEntity200 = unknown;
export type DeleteTaskEntityMutationResponse = unknown;
export type DeleteTaskEntityMutation = {
	Response: DeleteTaskEntityMutationResponse;
	PathParams: DeleteTaskEntityPathParams;
};
