import type { CreatePaymentStageDto } from '../CreatePaymentStageDto';
import type { PaymentStageEntity } from '../PaymentStageEntity';

export type CreatePaymentStage201 = PaymentStageEntity;
export type CreatePaymentStageMutationRequest = CreatePaymentStageDto;
export type CreatePaymentStageMutationResponse = PaymentStageEntity;
export type CreatePaymentStageMutation = {
	Response: CreatePaymentStageMutationResponse;
	Request: CreatePaymentStageMutationRequest;
};
