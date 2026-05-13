import type { DelegateTaskDto } from '../DelegateTaskDto';
import type { TaskEntity } from '../TaskEntity';

export type DelegateTaskPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DelegateTask200 = TaskEntity;
export type DelegateTaskMutationRequest = DelegateTaskDto;
export type DelegateTaskMutationResponse = TaskEntity;
export type DelegateTaskMutation = {
	Response: DelegateTaskMutationResponse;
	Request: DelegateTaskMutationRequest;
	PathParams: DelegateTaskPathParams;
};
