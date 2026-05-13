import type { TransactionType } from './TransactionType';

/**
 * @description Финансовая операция
 */
export type CreateTransactionDto = {
	/**
	 * @type string
	 */
	type: TransactionType;
	/**
	 * @description Дата транзакции в формате ISO 8601
	 * @type string, date-time
	 */
	date: Date;
	/**
	 * @description Комментарий к транзакции
	 * @type string
	 */
	comment?: string | null;
	/**
	 * @description Общая сумма транзакции
	 * @type number
	 */
	amount: number;
	/**
	 * @description Идентификатор счета-отправителя (для расхода и переводов)
	 * @type integer
	 */
	fromAccountId?: number | null;
	/**
	 * @description Идентификатор счета-получателя (для поступлений и переводов)
	 * @type integer
	 */
	toAccountId?: number | null;
	/**
	 * @description Идентификатор контрагента
	 * @type integer
	 */
	counterpartyId?: number | null;
	/**
	 * @description ДДС
	 * @type array | undefined
	 */
	cashFlows?: {
		/**
		 * @description Сумма
		 * @type number
		 */
		amount: number;
		/**
		 * @description Комментарий
		 * @type string | undefined
		 */
		comment?: string;
		/**
		 * @description Идентификатор статьи учета
		 * @type integer
		 */
		articleId?: number | null;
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
		 * @description Идентификатор планового платежа
		 * @type integer
		 */
		planPaymentId?: number | null;
		/**
		 * @description Идентификатор этапа оплаты
		 * @type integer
		 */
		paymentStageId?: number | null;
		/**
		 * @description Идентификатор этапа проекта
		 * @type integer
		 */
		projectStageId?: number | null;
		/**
		 * @description Дата начисления в формате ISO 8601
		 * @type string, date-time
		 */
		accrualDate: Date;
	}[];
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
