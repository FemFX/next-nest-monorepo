import type { SupplyOrderItemEntity } from '../SupplyOrderItemEntity';

export type DeleteSupplyOrderItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteSupplyOrderItem200 = SupplyOrderItemEntity;
export type DeleteSupplyOrderItemMutationResponse = SupplyOrderItemEntity;
export type DeleteSupplyOrderItemMutation = {
	Response: DeleteSupplyOrderItemMutationResponse;
	PathParams: DeleteSupplyOrderItemPathParams;
};
