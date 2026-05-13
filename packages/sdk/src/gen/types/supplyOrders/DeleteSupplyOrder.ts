import type { SupplyOrderEntity } from '../SupplyOrderEntity';

export type DeleteSupplyOrderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteSupplyOrder200 = SupplyOrderEntity;
export type DeleteSupplyOrderMutationResponse = SupplyOrderEntity;
export type DeleteSupplyOrderMutation = {
	Response: DeleteSupplyOrderMutationResponse;
	PathParams: DeleteSupplyOrderPathParams;
};
