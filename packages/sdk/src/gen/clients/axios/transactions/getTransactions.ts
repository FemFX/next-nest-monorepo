import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTransactionsQueryParams,
	GetTransactionsQueryResponse,
} from '../../../types/transactions/GetTransactions';

/**
 * @description Получение списка финансовых операций.
 * @summary Список
 * @link /api/transactions
 */
export async function getTransactions(
	params?: GetTransactionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTransactionsQueryResponse>> {
	const res = await client<GetTransactionsQueryResponse>({
		method: 'get',
		url: '/api/transactions',
		params,
		...options,
	});
	return res;
}
