import type { PaymentStageEntity } from '../PaymentStageEntity';

export type GetPaymentStagePathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type GetPaymentStage200 = PaymentStageEntity;
export type GetPaymentStageQueryResponse = PaymentStageEntity;
export type GetPaymentStageQuery = {
	Response: GetPaymentStageQueryResponse;
	PathParams: GetPaymentStagePathParams;
};
