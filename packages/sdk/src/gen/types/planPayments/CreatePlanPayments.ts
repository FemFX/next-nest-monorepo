import type { CreatePlanPaymentsDto } from '../CreatePlanPaymentsDto';
import type { PlanPaymentEntity } from '../PlanPaymentEntity';

export type CreatePlanPayments201 = PlanPaymentEntity[];
export type CreatePlanPaymentsMutationRequest = CreatePlanPaymentsDto;
export type CreatePlanPaymentsMutationResponse = PlanPaymentEntity[];
export type CreatePlanPaymentsMutation = {
	Response: CreatePlanPaymentsMutationResponse;
	Request: CreatePlanPaymentsMutationRequest;
};
