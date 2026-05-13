import type { CreateTaskChecklistItemDto } from '../CreateTaskChecklistItemDto';
import type { TaskChecklistItemEntity } from '../TaskChecklistItemEntity';

export type CreateChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	checklistId: number;
};
export type CreateChecklistItem200 = TaskChecklistItemEntity;
export type CreateChecklistItemMutationRequest = CreateTaskChecklistItemDto;
export type CreateChecklistItemMutationResponse = TaskChecklistItemEntity;
export type CreateChecklistItemMutation = {
	Response: CreateChecklistItemMutationResponse;
	Request: CreateChecklistItemMutationRequest;
	PathParams: CreateChecklistItemPathParams;
};
