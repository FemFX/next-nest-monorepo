import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetResourcesOptionsQueryParams,
	GetResourcesOptionsQueryResponse,
} from '../../../types/resources/GetResourcesOptions';

/**
 * @summary Опции
 * @link /api/resources/options
 */
export async function getResourcesOptions(
	params?: GetResourcesOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetResourcesOptionsQueryResponse>> {
	const res = await client<GetResourcesOptionsQueryResponse>({
		method: 'get',
		url: '/api/resources/options',
		params,
		...options,
	});
	return res;
}
