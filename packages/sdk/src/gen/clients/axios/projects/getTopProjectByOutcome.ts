import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTopProjectByOutcomeQueryResponse } from '../../../types/projects/GetTopProjectByOutcome';

/**
 * @summary Топ проектов по расходам
 * @link /api/projects/finances/top-by-outcome
 */
export async function getTopProjectByOutcome(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTopProjectByOutcomeQueryResponse>> {
	const res = await client<GetTopProjectByOutcomeQueryResponse>({
		method: 'get',
		url: '/api/projects/finances/top-by-outcome',
		...options,
	});
	return res;
}
