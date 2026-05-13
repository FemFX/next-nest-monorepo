import type { TransactionEntity } from '../TransactionEntity';

export type GetTransactionPathParams = {
	/**
	 * @description Уникальный идентификатор финансовой операции
	 * @type number
	 */
	id: number;
};
export type GetTransaction200 = TransactionEntity;
export type GetTransactionQueryResponse = TransactionEntity;
export type GetTransactionQuery = {
	Response: GetTransactionQueryResponse;
	PathParams: GetTransactionPathParams;
};
