import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetStagesQueryResponse } from '../../../types/stages/GetStages';

/**
 * @summary Список
 * @link /api/stages
 */
export async function getStages(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStagesQueryResponse>> {
	const res = await client<GetStagesQueryResponse>({
		method: 'get',
		url: '/api/stages',
		...options,
	});
	return res;
}
