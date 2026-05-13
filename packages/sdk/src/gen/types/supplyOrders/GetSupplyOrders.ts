import type { GetSupplyOrdersResponse } from '../GetSupplyOrdersResponse';

export type GetSupplyOrdersQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetSupplyOrders200 = GetSupplyOrdersResponse;
export type GetSupplyOrdersQueryResponse = GetSupplyOrdersResponse;
export type GetSupplyOrdersQuery = {
	Response: GetSupplyOrdersQueryResponse;
	QueryParams: GetSupplyOrdersQueryParams;
};
