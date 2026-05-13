import type { PlanPaymentEntity } from '../PlanPaymentEntity';

export type DeletePlanPaymentPathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type DeletePlanPayment200 = PlanPaymentEntity;
export type DeletePlanPaymentMutationResponse = PlanPaymentEntity;
export type DeletePlanPaymentMutation = {
	Response: DeletePlanPaymentMutationResponse;
	PathParams: DeletePlanPaymentPathParams;
};
