import type { CreateTaskChecklistDto } from '../CreateTaskChecklistDto';
import type { TaskChecklistEntity } from '../TaskChecklistEntity';

export type CreateTaskChecklistPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CreateTaskChecklist200 = TaskChecklistEntity;
export type CreateTaskChecklistMutationRequest = CreateTaskChecklistDto;
export type CreateTaskChecklistMutationResponse = TaskChecklistEntity;
export type CreateTaskChecklistMutation = {
	Response: CreateTaskChecklistMutationResponse;
	Request: CreateTaskChecklistMutationRequest;
	PathParams: CreateTaskChecklistPathParams;
};
