import type { TaskChecklistItemEntity } from '../TaskChecklistItemEntity';

export type DeleteChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteChecklistItem200 = TaskChecklistItemEntity;
export type DeleteChecklistItemMutationResponse = TaskChecklistItemEntity;
export type DeleteChecklistItemMutation = {
	Response: DeleteChecklistItemMutationResponse;
	PathParams: DeleteChecklistItemPathParams;
};
