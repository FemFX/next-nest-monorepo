import type { PaymentStageEntity } from '../PaymentStageEntity';

export type DeletePaymentStagePathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type DeletePaymentStage200 = PaymentStageEntity;
export type DeletePaymentStageMutationResponse = PaymentStageEntity;
export type DeletePaymentStageMutation = {
	Response: DeletePaymentStageMutationResponse;
	PathParams: DeletePaymentStagePathParams;
};
