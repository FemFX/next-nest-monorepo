import type { CashFlowEntity } from '../CashFlowEntity';

export type GetCashFlowsQueryParams = {
	/**
	 * @description Идентификатор планового платежа
	 * @type number | undefined
	 */
	projectStageId?: number;
	/**
	 * @description Идентификатор планового платежа
	 * @type number | undefined
	 */
	planPaymentId?: number;
	/**
	 * @description Идентификатор транзакции
	 * @type number | undefined
	 */
	transactionId?: number;
	/**
	 * @description Идентификатор финансовой статьи
	 * @type number | undefined
	 */
	articleId?: number;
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
export type GetCashFlows200 = CashFlowEntity[];
export type GetCashFlowsQueryResponse = CashFlowEntity[];
export type GetCashFlowsQuery = {
	Response: GetCashFlowsQueryResponse;
	QueryParams: GetCashFlowsQueryParams;
};
