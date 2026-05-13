import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTransactionMutationRequest,
	UpdateTransactionMutationResponse,
	UpdateTransactionPathParams,
} from '../../../types/transactions/UpdateTransaction';

/**
 * @description Обновление существующей финансовой операции.
 * @summary Обновить
 * @link /api/transactions/:id
 */
export async function updateTransaction(
	id: UpdateTransactionPathParams['id'],
	data?: UpdateTransactionMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTransactionMutationResponse>> {
	const res = await client<
		UpdateTransactionMutationResponse,
		UpdateTransactionMutationRequest
	>({ method: 'patch', url: `/api/transactions/${id}`, data, ...options });
	return res;
}
