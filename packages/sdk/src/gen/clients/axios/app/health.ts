import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { HealthQueryResponse } from '../../../types/app/Health';

/**
 * @summary Статус
 * @link /api/health
 */
export async function health(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<HealthQueryResponse>> {
	const res = await client<HealthQueryResponse>({
		method: 'get',
		url: '/api/health',
		...options,
	});
	return res;
}
