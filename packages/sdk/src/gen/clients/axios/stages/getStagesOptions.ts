import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetStagesOptionsQueryResponse } from '../../../types/stages/GetStagesOptions';

/**
 * @summary Опции
 * @link /api/stages/options
 */
export async function getStagesOptions(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStagesOptionsQueryResponse>> {
	const res = await client<GetStagesOptionsQueryResponse>({
		method: 'get',
		url: '/api/stages/options',
		...options,
	});
	return res;
}
