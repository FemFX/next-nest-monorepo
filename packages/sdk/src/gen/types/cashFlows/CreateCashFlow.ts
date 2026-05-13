import type { CashFlowEntity } from '../CashFlowEntity';
import type { CreateCashFlowDto } from '../CreateCashFlowDto';

export type CreateCashFlow201 = CashFlowEntity;
export type CreateCashFlowMutationRequest = CreateCashFlowDto;
export type CreateCashFlowMutationResponse = CashFlowEntity;
export type CreateCashFlowMutation = {
	Response: CreateCashFlowMutationResponse;
	Request: CreateCashFlowMutationRequest;
};
