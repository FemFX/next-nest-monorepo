import type { CreateSupplyOrderItemDto } from '../CreateSupplyOrderItemDto';
import type { SupplyOrderItemEntity } from '../SupplyOrderItemEntity';

export type CreateSupplyOrderItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type CreateSupplyOrderItem200 = SupplyOrderItemEntity;
export type CreateSupplyOrderItemMutationRequest = CreateSupplyOrderItemDto;
export type CreateSupplyOrderItemMutationResponse = SupplyOrderItemEntity;
export type CreateSupplyOrderItemMutation = {
	Response: CreateSupplyOrderItemMutationResponse;
	Request: CreateSupplyOrderItemMutationRequest;
	PathParams: CreateSupplyOrderItemPathParams;
};
