import type { CreateWorkActItemDto } from '../CreateWorkActItemDto';
import type { WorkActItemEntity } from '../WorkActItemEntity';

export type CreateWorkActItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CreateWorkActItem200 = WorkActItemEntity;
export type CreateWorkActItemMutationRequest = CreateWorkActItemDto;
export type CreateWorkActItemMutationResponse = WorkActItemEntity;
export type CreateWorkActItemMutation = {
	Response: CreateWorkActItemMutationResponse;
	Request: CreateWorkActItemMutationRequest;
	PathParams: CreateWorkActItemPathParams;
};
