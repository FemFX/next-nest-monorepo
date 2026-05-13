import type { TaskEntity } from '../TaskEntity';

export type DeleteTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteTask200 = TaskEntity;
export type DeleteTaskMutationResponse = TaskEntity;
export type DeleteTaskMutation = {
	Response: DeleteTaskMutationResponse;
	PathParams: DeleteTaskPathParams;
};
