import type { TransactionEntity } from '../TransactionEntity';

export type DeleteTransactionPathParams = {
	/**
	 * @description Уникальный идентификатор финансовой операции
	 * @type number
	 */
	id: number;
};
export type DeleteTransaction200 = TransactionEntity;
export type DeleteTransactionMutationResponse = TransactionEntity;
export type DeleteTransactionMutation = {
	Response: DeleteTransactionMutationResponse;
	PathParams: DeleteTransactionPathParams;
};
