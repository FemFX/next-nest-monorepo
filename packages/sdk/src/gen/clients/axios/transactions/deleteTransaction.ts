import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTransactionMutationResponse,
	DeleteTransactionPathParams,
} from '../../../types/transactions/DeleteTransaction';

/**
 * @description Удаление финансовой операции.
 * @summary Удалить
 * @link /api/transactions/:id
 */
export async function deleteTransaction(
	id: DeleteTransactionPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTransactionMutationResponse>> {
	const res = await client<DeleteTransactionMutationResponse>({
		method: 'delete',
		url: `/api/transactions/${id}`,
		...options,
	});
	return res;
}
