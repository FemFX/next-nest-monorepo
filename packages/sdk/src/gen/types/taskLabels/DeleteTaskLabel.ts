import type { TaskLabelEntity } from '../TaskLabelEntity';

export type DeleteTaskLabelPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteTaskLabel200 = TaskLabelEntity;
export type DeleteTaskLabelMutationResponse = TaskLabelEntity;
export type DeleteTaskLabelMutation = {
	Response: DeleteTaskLabelMutationResponse;
	PathParams: DeleteTaskLabelPathParams;
};
