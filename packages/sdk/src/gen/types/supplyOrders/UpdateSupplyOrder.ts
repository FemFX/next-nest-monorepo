import type { SupplyOrderEntity } from '../SupplyOrderEntity';
import type { UpdateSupplyOrderDto } from '../UpdateSupplyOrderDto';

export type UpdateSupplyOrderPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateSupplyOrder200 = SupplyOrderEntity;
export type UpdateSupplyOrderMutationRequest = Omit<
	NonNullable<UpdateSupplyOrderDto>,
	'title'
>;
export type UpdateSupplyOrderMutationResponse = SupplyOrderEntity;
export type UpdateSupplyOrderMutation = {
	Response: UpdateSupplyOrderMutationResponse;
	Request: UpdateSupplyOrderMutationRequest;
	PathParams: UpdateSupplyOrderPathParams;
};
