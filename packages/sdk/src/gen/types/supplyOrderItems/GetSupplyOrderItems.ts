import type { GetSupplyOrderItemsResponse } from '../GetSupplyOrderItemsResponse';

export type GetSupplyOrderItemsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetSupplyOrderItems200 = GetSupplyOrderItemsResponse;
export type GetSupplyOrderItemsQueryResponse = GetSupplyOrderItemsResponse;
export type GetSupplyOrderItemsQuery = {
	Response: GetSupplyOrderItemsQueryResponse;
	PathParams: GetSupplyOrderItemsPathParams;
};
