import type { TransactionEntity } from '../TransactionEntity';
import type { UpdateTransactionDto } from '../UpdateTransactionDto';

export type UpdateTransactionPathParams = {
	/**
	 * @description Уникальный идентификатор финансовой операции
	 * @type number
	 */
	id: number;
};
export type UpdateTransaction200 = TransactionEntity;
export type UpdateTransactionMutationRequest = UpdateTransactionDto;
export type UpdateTransactionMutationResponse = TransactionEntity;
export type UpdateTransactionMutation = {
	Response: UpdateTransactionMutationResponse;
	Request: UpdateTransactionMutationRequest;
	PathParams: UpdateTransactionPathParams;
};
