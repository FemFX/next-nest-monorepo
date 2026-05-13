import type { SupplyRequestEntity } from '../SupplyRequestEntity';

export type DeleteSupplyRequestPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteSupplyRequest200 = SupplyRequestEntity;
export type DeleteSupplyRequestMutationResponse = SupplyRequestEntity;
export type DeleteSupplyRequestMutation = {
	Response: DeleteSupplyRequestMutationResponse;
	PathParams: DeleteSupplyRequestPathParams;
};
