import type { PaymentStageEntity } from '../PaymentStageEntity';
import type { UpdatePaymentStageDto } from '../UpdatePaymentStageDto';

export type UpdatePaymentStagePathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type UpdatePaymentStage200 = PaymentStageEntity;
export type UpdatePaymentStageMutationRequest = UpdatePaymentStageDto;
export type UpdatePaymentStageMutationResponse = PaymentStageEntity;
export type UpdatePaymentStageMutation = {
	Response: UpdatePaymentStageMutationResponse;
	Request: UpdatePaymentStageMutationRequest;
	PathParams: UpdatePaymentStagePathParams;
};
