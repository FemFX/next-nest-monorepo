import type { TransactionType } from './TransactionType';

/**
 * @description Финансовая операция
 */
export type UpdateTransactionDto = {
	/**
	 * @type string | undefined
	 */
	type?: TransactionType;
	/**
	 * @description Дата транзакции в формате ISO 8601
	 * @type string | undefined, date-time
	 */
	date?: Date;
	/**
	 * @description Комментарий к транзакции
	 * @type string
	 */
	comment?: string | null;
	/**
	 * @description Общая сумма транзакции
	 * @type number | undefined
	 */
	amount?: number;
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
};
