import type { PlanPaymentEntity } from '../PlanPaymentEntity';
import type { SplitPlanPaymentDto } from '../SplitPlanPaymentDto';

export type SplitPlanPaymentPathParams = {
	/**
	 * @description Уникальный идентификатор планового платежа
	 * @type number
	 */
	id: number;
};
export type SplitPlanPayment201 = PlanPaymentEntity[];
export type SplitPlanPaymentMutationRequest = SplitPlanPaymentDto;
export type SplitPlanPaymentMutationResponse = PlanPaymentEntity[];
export type SplitPlanPaymentMutation = {
	Response: SplitPlanPaymentMutationResponse;
	Request: SplitPlanPaymentMutationRequest;
	PathParams: SplitPlanPaymentPathParams;
};
