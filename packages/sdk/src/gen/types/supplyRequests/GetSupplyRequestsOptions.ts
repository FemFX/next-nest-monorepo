import type { GetSupplyRequestsOptionsResponse } from '../GetSupplyRequestsOptionsResponse';

export type GetSupplyRequestsOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetSupplyRequestsOptions200 = GetSupplyRequestsOptionsResponse;
export type GetSupplyRequestsOptionsQueryResponse =
	GetSupplyRequestsOptionsResponse;
export type GetSupplyRequestsOptionsQuery = {
	Response: GetSupplyRequestsOptionsQueryResponse;
	QueryParams: GetSupplyRequestsOptionsQueryParams;
};
