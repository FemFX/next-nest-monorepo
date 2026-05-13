import type { SupplyRequestEntity } from '../SupplyRequestEntity';

export type GetSupplyRequestPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetSupplyRequest200 = SupplyRequestEntity;
export type GetSupplyRequestQueryResponse = SupplyRequestEntity;
export type GetSupplyRequestQuery = {
	Response: GetSupplyRequestQueryResponse;
	PathParams: GetSupplyRequestPathParams;
};
