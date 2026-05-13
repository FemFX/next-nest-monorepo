import type { GetSupplyOrdersOptionsResponse } from '../GetSupplyOrdersOptionsResponse';

export type GetSupplyOrdersOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetSupplyOrdersOptions200 = GetSupplyOrdersOptionsResponse;
export type GetSupplyOrdersOptionsQueryResponse =
	GetSupplyOrdersOptionsResponse;
export type GetSupplyOrdersOptionsQuery = {
	Response: GetSupplyOrdersOptionsQueryResponse;
	QueryParams: GetSupplyOrdersOptionsQueryParams;
};
