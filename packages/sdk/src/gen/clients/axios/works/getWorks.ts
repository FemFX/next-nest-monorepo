import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetWorksQueryResponse } from '../../../types/works/GetWorks';

/**
 * @summary Список
 * @link /api/works
 */
export async function getWorks(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorksQueryResponse>> {
	const res = await client<GetWorksQueryResponse>({
		method: 'get',
		url: '/api/works',
		...options,
	});
	return res;
}
