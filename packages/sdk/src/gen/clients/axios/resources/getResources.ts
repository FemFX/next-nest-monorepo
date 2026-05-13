import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetResourcesQueryResponse } from '../../../types/resources/GetResources';

/**
 * @summary Список
 * @link /api/resources
 */
export async function getResources(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetResourcesQueryResponse>> {
	const res = await client<GetResourcesQueryResponse>({
		method: 'get',
		url: '/api/resources',
		...options,
	});
	return res;
}
