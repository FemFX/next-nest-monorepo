import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetProjectOptionsQueryResponse } from '../../../types/projects/GetProjectOptions';

/**
 * @summary Опции
 * @link /api/projects/options
 */
export async function getProjectOptions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectOptionsQueryResponse>> {
	const res = await client<GetProjectOptionsQueryResponse>({
		method: 'get',
		url: '/api/projects/options',
		...options,
	});
	return res;
}
