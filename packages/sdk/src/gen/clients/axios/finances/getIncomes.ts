import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetIncomesQueryParams,
	GetIncomesQueryResponse,
} from '../../../types/finances/GetIncomes';

/**
 * @summary Доходы
 * @link /api/finances/incomes
 */
export async function getIncomes(
	params?: GetIncomesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetIncomesQueryResponse>> {
	const res = await client<GetIncomesQueryResponse>({
		method: 'get',
		url: '/api/finances/incomes',
		params,
		...options,
	});
	return res;
}
