import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetWorksOptionsQueryParams,
	GetWorksOptionsQueryResponse,
} from '../../../types/works/GetWorksOptions';

/**
 * @summary Опции
 * @link /api/works/options
 */
export async function getWorksOptions(
	params?: GetWorksOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetWorksOptionsQueryResponse>> {
	const res = await client<GetWorksOptionsQueryResponse>({
		method: 'get',
		url: '/api/works/options',
		params,
		...options,
	});
	return res;
}
