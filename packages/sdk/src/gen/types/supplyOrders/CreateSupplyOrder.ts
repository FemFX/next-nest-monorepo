import type { CreateSupplyOrderDto } from '../CreateSupplyOrderDto';
import type { SupplyOrderEntity } from '../SupplyOrderEntity';

export type CreateSupplyOrder200 = SupplyOrderEntity;
export type CreateSupplyOrderMutationRequest = Omit<
	NonNullable<CreateSupplyOrderDto>,
	'title'
>;
export type CreateSupplyOrderMutationResponse = SupplyOrderEntity;
export type CreateSupplyOrderMutation = {
	Response: CreateSupplyOrderMutationResponse;
	Request: CreateSupplyOrderMutationRequest;
};
