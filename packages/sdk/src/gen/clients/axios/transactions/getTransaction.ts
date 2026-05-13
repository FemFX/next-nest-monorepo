import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTransactionPathParams,
	GetTransactionQueryResponse,
} from '../../../types/transactions/GetTransaction';

/**
 * @description Поиск конкретной финансовой операции по идентификатору.
 * @summary Найти
 * @link /api/transactions/:id
 */
export async function getTransaction(
	id: GetTransactionPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTransactionQueryResponse>> {
	const res = await client<GetTransactionQueryResponse>({
		method: 'get',
		url: `/api/transactions/${id}`,
		...options,
	});
	return res;
}
