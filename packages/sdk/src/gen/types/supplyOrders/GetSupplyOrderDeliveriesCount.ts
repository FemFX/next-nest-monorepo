import type { GetSupplyOrderDeliveriesCountResponse } from '../GetSupplyOrderDeliveriesCountResponse';

export type GetSupplyOrderDeliveriesCountQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetSupplyOrderDeliveriesCount200 =
	GetSupplyOrderDeliveriesCountResponse;
export type GetSupplyOrderDeliveriesCountQueryResponse =
	GetSupplyOrderDeliveriesCountResponse;
export type GetSupplyOrderDeliveriesCountQuery = {
	Response: GetSupplyOrderDeliveriesCountQueryResponse;
	QueryParams: GetSupplyOrderDeliveriesCountQueryParams;
};
