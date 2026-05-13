import type { TaskLabelEntity } from '../TaskLabelEntity';
import type { UpdateTaskLabelDto } from '../UpdateTaskLabelDto';

export type UpdateTaskLabelPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateTaskLabel200 = TaskLabelEntity;
export type UpdateTaskLabelMutationRequest = UpdateTaskLabelDto;
export type UpdateTaskLabelMutationResponse = TaskLabelEntity;
export type UpdateTaskLabelMutation = {
	Response: UpdateTaskLabelMutationResponse;
	Request: UpdateTaskLabelMutationRequest;
	PathParams: UpdateTaskLabelPathParams;
};
