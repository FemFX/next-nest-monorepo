import type { TaskChecklistEntity } from '../TaskChecklistEntity';
import type { UpdateTaskChecklistDto } from '../UpdateTaskChecklistDto';

export type UpdateTaskChecklistPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateTaskChecklist200 = TaskChecklistEntity;
export type UpdateTaskChecklistMutationRequest = UpdateTaskChecklistDto;
export type UpdateTaskChecklistMutationResponse = TaskChecklistEntity;
export type UpdateTaskChecklistMutation = {
	Response: UpdateTaskChecklistMutationResponse;
	Request: UpdateTaskChecklistMutationRequest;
	PathParams: UpdateTaskChecklistPathParams;
};
