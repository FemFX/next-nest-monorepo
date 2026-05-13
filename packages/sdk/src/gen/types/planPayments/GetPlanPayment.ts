import type { PlanPaymentEntity } from '../PlanPaymentEntity';

export type GetPlanPaymentPathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type GetPlanPayment200 = PlanPaymentEntity;
export type GetPlanPaymentQueryResponse = PlanPaymentEntity;
export type GetPlanPaymentQuery = {
	Response: GetPlanPaymentQueryResponse;
	PathParams: GetPlanPaymentPathParams;
};
