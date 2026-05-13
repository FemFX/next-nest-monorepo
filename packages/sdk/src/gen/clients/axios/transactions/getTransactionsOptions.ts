import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTransactionsOptionsQueryParams,
	GetTransactionsOptionsQueryResponse,
} from '../../../types/transactions/GetTransactionsOptions';

/**
 * @description Получение финансовых операций в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/transactions/options
 */
export async function getTransactionsOptions(
	params?: GetTransactionsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTransactionsOptionsQueryResponse>> {
	const res = await client<GetTransactionsOptionsQueryResponse>({
		method: 'get',
		url: '/api/transactions/options',
		params,
		...options,
	});
	return res;
}
