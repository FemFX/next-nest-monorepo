import type { CreatePlanPaymentDto } from '../CreatePlanPaymentDto';
import type { PlanPaymentEntity } from '../PlanPaymentEntity';

export type CreatePlanPayment201 = PlanPaymentEntity;
export type CreatePlanPaymentMutationRequest = CreatePlanPaymentDto;
export type CreatePlanPaymentMutationResponse = PlanPaymentEntity;
export type CreatePlanPaymentMutation = {
	Response: CreatePlanPaymentMutationResponse;
	Request: CreatePlanPaymentMutationRequest;
};
