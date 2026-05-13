import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTopProjectByIncomeQueryResponse } from '../../../types/projects/GetTopProjectByIncome';

/**
 * @summary Топ проектов по расходам
 * @link /api/projects/finances/top-by-income
 */
export async function getTopProjectByIncome(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTopProjectByIncomeQueryResponse>> {
	const res = await client<GetTopProjectByIncomeQueryResponse>({
		method: 'get',
		url: '/api/projects/finances/top-by-income',
		...options,
	});
	return res;
}
