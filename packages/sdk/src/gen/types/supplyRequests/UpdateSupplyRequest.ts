import type { SupplyRequestEntity } from '../SupplyRequestEntity';
import type { UpdateSupplyRequestDto } from '../UpdateSupplyRequestDto';

export type UpdateSupplyRequestPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateSupplyRequest200 = SupplyRequestEntity;
export type UpdateSupplyRequestMutationRequest = UpdateSupplyRequestDto;
export type UpdateSupplyRequestMutationResponse = SupplyRequestEntity;
export type UpdateSupplyRequestMutation = {
	Response: UpdateSupplyRequestMutationResponse;
	Request: UpdateSupplyRequestMutationRequest;
	PathParams: UpdateSupplyRequestPathParams;
};
