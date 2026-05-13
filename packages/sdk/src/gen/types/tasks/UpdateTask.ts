import type { TaskEntity } from '../TaskEntity';
import type { UpdateTaskDto } from '../UpdateTaskDto';

export type UpdateTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateTask200 = TaskEntity;
export type UpdateTaskMutationRequest = UpdateTaskDto;
export type UpdateTaskMutationResponse = TaskEntity;
export type UpdateTaskMutation = {
	Response: UpdateTaskMutationResponse;
	Request: UpdateTaskMutationRequest;
	PathParams: UpdateTaskPathParams;
};
