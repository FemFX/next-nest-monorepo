import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetCurrentSessionQueryResponse } from '../../../types/sessions/GetCurrentSession';

/**
 * @summary Текущая сессия
 * @link /api/sessions/current
 */
export async function getCurrentSession(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCurrentSessionQueryResponse>> {
	const res = await client<GetCurrentSessionQueryResponse>({
		method: 'get',
		url: '/api/sessions/current',
		...options,
	});
	return res;
}
