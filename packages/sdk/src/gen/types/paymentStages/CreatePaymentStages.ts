import type { CreatePaymentStagesDto } from '../CreatePaymentStagesDto';
import type { PaymentStageEntity } from '../PaymentStageEntity';

export type CreatePaymentStages201 = PaymentStageEntity[];
export type CreatePaymentStagesMutationRequest = CreatePaymentStagesDto;
export type CreatePaymentStagesMutationResponse = PaymentStageEntity[];
export type CreatePaymentStagesMutation = {
	Response: CreatePaymentStagesMutationResponse;
	Request: CreatePaymentStagesMutationRequest;
};
