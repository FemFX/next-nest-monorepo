import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTransactionMutationRequest,
	CreateTransactionMutationResponse,
} from '../../../types/transactions/CreateTransaction';

/**
 * @description Создание новой финансовой операции.
 * @summary Создать
 * @link /api/transactions
 */
export async function createTransaction(
	data: CreateTransactionMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTransactionMutationResponse>> {
	const res = await client<
		CreateTransactionMutationResponse,
		CreateTransactionMutationRequest
	>({ method: 'post', url: '/api/transactions', data, ...options });
	return res;
}
