import type { UpdateWorkActItemDto } from '../UpdateWorkActItemDto';
import type { WorkActItemEntity } from '../WorkActItemEntity';

export type UpdateWorkActItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateWorkActItem200 = WorkActItemEntity;
export type UpdateWorkActItemMutationRequest = UpdateWorkActItemDto;
export type UpdateWorkActItemMutationResponse = WorkActItemEntity;
export type UpdateWorkActItemMutation = {
	Response: UpdateWorkActItemMutationResponse;
	Request: UpdateWorkActItemMutationRequest;
	PathParams: UpdateWorkActItemPathParams;
};
