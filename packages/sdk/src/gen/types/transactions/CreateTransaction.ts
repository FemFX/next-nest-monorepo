import type { CreateTransactionDto } from '../CreateTransactionDto';
import type { TransactionEntity } from '../TransactionEntity';

export type CreateTransaction201 = TransactionEntity;
export type CreateTransactionMutationRequest = CreateTransactionDto;
export type CreateTransactionMutationResponse = TransactionEntity;
export type CreateTransactionMutation = {
	Response: CreateTransactionMutationResponse;
	Request: CreateTransactionMutationRequest;
};
