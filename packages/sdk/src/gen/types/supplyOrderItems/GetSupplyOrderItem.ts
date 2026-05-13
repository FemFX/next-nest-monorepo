import type { SupplyOrderItemEntity } from '../SupplyOrderItemEntity';

export type GetSupplyOrderItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetSupplyOrderItem200 = SupplyOrderItemEntity;
export type GetSupplyOrderItemQueryResponse = SupplyOrderItemEntity;
export type GetSupplyOrderItemQuery = {
	Response: GetSupplyOrderItemQueryResponse;
	PathParams: GetSupplyOrderItemPathParams;
};
