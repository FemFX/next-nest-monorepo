import type { RejectTaskDto } from '../RejectTaskDto';
import type { TaskEntity } from '../TaskEntity';

export type RejectTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type RejectTask200 = TaskEntity;
export type RejectTaskMutationRequest = RejectTaskDto;
export type RejectTaskMutationResponse = TaskEntity;
export type RejectTaskMutation = {
	Response: RejectTaskMutationResponse;
	Request: RejectTaskMutationRequest;
	PathParams: RejectTaskPathParams;
};
