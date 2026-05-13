import type { FinancialAccountType } from '../FinancialAccountType';
import type { TransactionEntity } from '../TransactionEntity';
import type { TransactionType } from '../TransactionType';

export type GetTransactionsQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: TransactionType;
	/**
	 * @description Идентификатор финансового счета
	 * @type number | undefined
	 */
	financialAccountId?: number;
	/**
	 * @type string | undefined
	 */
	financialAccountType?: FinancialAccountType;
	/**
	 * @description Идентификатор планового платежа
	 * @type number | undefined
	 */
	planPaymentId?: number;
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
export type GetTransactions200 = TransactionEntity[];
export type GetTransactionsQueryResponse = TransactionEntity[];
export type GetTransactionsQuery = {
	Response: GetTransactionsQueryResponse;
	QueryParams: GetTransactionsQueryParams;
};
