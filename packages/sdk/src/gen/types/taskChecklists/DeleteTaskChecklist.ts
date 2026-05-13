import type { TaskChecklistEntity } from '../TaskChecklistEntity';

export type DeleteTaskChecklistPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteTaskChecklist200 = TaskChecklistEntity;
export type DeleteTaskChecklistMutationResponse = TaskChecklistEntity;
export type DeleteTaskChecklistMutation = {
	Response: DeleteTaskChecklistMutationResponse;
	PathParams: DeleteTaskChecklistPathParams;
};
