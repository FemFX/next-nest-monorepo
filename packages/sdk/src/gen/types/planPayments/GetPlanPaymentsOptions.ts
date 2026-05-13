import type { PlanPaymentType } from '../PlanPaymentType';

export type GetPlanPaymentsOptionsQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: PlanPaymentType;
};
export type GetPlanPaymentsOptions200 = unknown;
export type GetPlanPaymentsOptionsQueryResponse = unknown;
export type GetPlanPaymentsOptionsQuery = {
	Response: GetPlanPaymentsOptionsQueryResponse;
	QueryParams: GetPlanPaymentsOptionsQueryParams;
};
