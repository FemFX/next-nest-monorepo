import type { GetSupplyRequestsResponse } from '../GetSupplyRequestsResponse';

export type GetSupplyRequestsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetSupplyRequests200 = GetSupplyRequestsResponse;
export type GetSupplyRequestsQueryResponse = GetSupplyRequestsResponse;
export type GetSupplyRequestsQuery = {
	Response: GetSupplyRequestsQueryResponse;
	QueryParams: GetSupplyRequestsQueryParams;
};
