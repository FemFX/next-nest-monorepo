import type { PlanPaymentType } from './PlanPaymentType';

/**
 * @description Плановый платеж
 */
export type CreatePlanPaymentDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Комментарий
	 * @type string
	 */
	description?: string | null;
	/**
	 * @type string
	 */
	type: PlanPaymentType;
	/**
	 * @description Плановая дата в формате ISO 8601
	 * @type string, date-time
	 */
	date?: Date | null;
	/**
	 * @description Плановая сумма
	 * @type number
	 */
	amount: number;
	/**
	 * @description Идентификатор проекта
	 * @type integer
	 */
	projectId?: number | null;
	/**
	 * @description Идентификатор архитектурного проекта
	 * @type integer
	 */
	architecturalProjectId?: number | null;
	/**
	 * @description Идентификатор доп соглашения
	 * @type integer
	 */
	projectAgreementId?: number | null;
	/**
	 * @description Идентификатор заказа
	 * @type integer
	 */
	supplyOrderId?: number | null;
	/**
	 * @description Идентификатор договора проекта
	 * @type integer
	 */
	projectContractId?: number | null;
	/**
	 * @description Идентификатор договора архитектурного проекта
	 * @type integer
	 */
	architecturalProjectContractId?: number | null;
	/**
	 * @description Идентификатор акта работ
	 * @type integer
	 */
	workActId?: number | null;
	/**
	 * @description Идентификатор контрагента
	 * @type integer
	 */
	counterpartyId?: number | null;
	/**
	 * @description Идентификатор счета
	 * @type integer
	 */
	accountId?: number | null;
	/**
	 * @description Вложения
	 * @type array | undefined
	 */
	attachments?: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Id объекта в хранилище
		 * @type string
		 */
		objectId: string;
	}[];
};
