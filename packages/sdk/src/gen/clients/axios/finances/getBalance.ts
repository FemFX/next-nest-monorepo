import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetBalanceQueryResponse } from '../../../types/finances/GetBalance';

/**
 * @summary Баланс
 * @link /api/finances/balance
 */
export async function getBalance(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetBalanceQueryResponse>> {
	const res = await client<GetBalanceQueryResponse>({
		method: 'get',
		url: '/api/finances/balance',
		...options,
	});
	return res;
}
