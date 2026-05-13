import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetSessionsQueryResponse } from '../../../types/sessions/GetSessions';

/**
 * @summary Список сессий
 * @link /api/sessions
 */
export async function getSessions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSessionsQueryResponse>> {
	const res = await client<GetSessionsQueryResponse>({
		method: 'get',
		url: '/api/sessions',
		...options,
	});
	return res;
}
