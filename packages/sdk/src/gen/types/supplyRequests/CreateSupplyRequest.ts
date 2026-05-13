import type { CreateSupplyRequestDto } from '../CreateSupplyRequestDto';
import type { SupplyRequestEntity } from '../SupplyRequestEntity';

export type CreateSupplyRequest200 = SupplyRequestEntity;
export type CreateSupplyRequestMutationRequest = CreateSupplyRequestDto;
export type CreateSupplyRequestMutationResponse = SupplyRequestEntity;
export type CreateSupplyRequestMutation = {
	Response: CreateSupplyRequestMutationResponse;
	Request: CreateSupplyRequestMutationRequest;
};
