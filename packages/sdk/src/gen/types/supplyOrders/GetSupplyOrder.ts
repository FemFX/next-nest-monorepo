import type { SupplyOrderEntity } from '../SupplyOrderEntity';

export type GetSupplyOrderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetSupplyOrder200 = SupplyOrderEntity;
export type GetSupplyOrderQueryResponse = SupplyOrderEntity;
export type GetSupplyOrderQuery = {
	Response: GetSupplyOrderQueryResponse;
	PathParams: GetSupplyOrderPathParams;
};
