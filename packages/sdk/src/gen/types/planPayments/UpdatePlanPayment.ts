import type { PlanPaymentEntity } from '../PlanPaymentEntity';
import type { UpdatePlanPaymentDto } from '../UpdatePlanPaymentDto';

export type UpdatePlanPaymentPathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type UpdatePlanPayment200 = PlanPaymentEntity;
export type UpdatePlanPaymentMutationRequest = UpdatePlanPaymentDto;
export type UpdatePlanPaymentMutationResponse = PlanPaymentEntity;
export type UpdatePlanPaymentMutation = {
	Response: UpdatePlanPaymentMutationResponse;
	Request: UpdatePlanPaymentMutationRequest;
	PathParams: UpdatePlanPaymentPathParams;
};
