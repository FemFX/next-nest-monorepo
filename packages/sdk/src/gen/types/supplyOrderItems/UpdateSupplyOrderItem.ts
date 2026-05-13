import type { SupplyOrderItemEntity } from '../SupplyOrderItemEntity';
import type { UpdateSupplyOrderItemDto } from '../UpdateSupplyOrderItemDto';

export type UpdateSupplyOrderItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateSupplyOrderItem200 = SupplyOrderItemEntity;
export type UpdateSupplyOrderItemMutationRequest = UpdateSupplyOrderItemDto;
export type UpdateSupplyOrderItemMutationResponse = SupplyOrderItemEntity;
export type UpdateSupplyOrderItemMutation = {
	Response: UpdateSupplyOrderItemMutationResponse;
	Request: UpdateSupplyOrderItemMutationRequest;
	PathParams: UpdateSupplyOrderItemPathParams;
};
