import type { TaskChecklistItemEntity } from '../TaskChecklistItemEntity';
import type { UpdateTaskChecklistItemDto } from '../UpdateTaskChecklistItemDto';

export type UpdateChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateChecklistItem200 = TaskChecklistItemEntity;
export type UpdateChecklistItemMutationRequest = UpdateTaskChecklistItemDto;
export type UpdateChecklistItemMutationResponse = TaskChecklistItemEntity;
export type UpdateChecklistItemMutation = {
	Response: UpdateChecklistItemMutationResponse;
	Request: UpdateChecklistItemMutationRequest;
	PathParams: UpdateChecklistItemPathParams;
};
