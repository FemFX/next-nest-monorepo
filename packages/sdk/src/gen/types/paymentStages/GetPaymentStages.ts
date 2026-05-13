import type { PaymentStageEntity } from '../PaymentStageEntity';

export type GetPaymentStagesQueryParams = {
	/**
	 * @description Идентификатор архитектурного проекта
	 * @type number | undefined
	 */
	architecturalProjectId?: number;
	/**
	 * @description Идентификатор проекта
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetPaymentStages200 = PaymentStageEntity[];
export type GetPaymentStagesQueryResponse = PaymentStageEntity[];
export type GetPaymentStagesQuery = {
	Response: GetPaymentStagesQueryResponse;
	QueryParams: GetPaymentStagesQueryParams;
};
