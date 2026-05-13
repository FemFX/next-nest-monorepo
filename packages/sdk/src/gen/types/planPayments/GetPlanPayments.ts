import type { FinancialAccountType } from '../FinancialAccountType';
import type { PlanPaymentEntity } from '../PlanPaymentEntity';

export type GetPlanPaymentsQueryParams = {
	/**
	 * @type string | undefined
	 */
	financialAccountType?: FinancialAccountType;
	/**
	 * @description Идентификатор заказа на снабжение
	 * @type number | undefined
	 */
	orderId?: number;
	/**
	 * @description Идентификатор финансовой статьи
	 * @type number | undefined
	 */
	articleId?: number;
	/**
	 * @description Идентификатор финансового счета
	 * @type number | undefined
	 */
	financialAccountId?: number;
	/**
	 * @description Идентификатор акта на выполнение работ
	 * @type number | undefined
	 */
	workActId?: number;
	/**
	 * @description Идентификатор договора на оказание услуг проектирования
	 * @type number | undefined
	 */
	architecturalProjectContractId?: number;
	/**
	 * @description Идентификатор дополнительного соглашения
	 * @type number | undefined
	 */
	projectAgreementId?: number;
	/**
	 * @description Идентификатор договора подряда
	 * @type number | undefined
	 */
	projectContractId?: number;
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
export type GetPlanPayments200 = PlanPaymentEntity[];
export type GetPlanPaymentsQueryResponse = PlanPaymentEntity[];
export type GetPlanPaymentsQuery = {
	Response: GetPlanPaymentsQueryResponse;
	QueryParams: GetPlanPaymentsQueryParams;
};
