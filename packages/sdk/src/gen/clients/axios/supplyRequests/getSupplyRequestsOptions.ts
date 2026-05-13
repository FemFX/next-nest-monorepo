import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyRequestsOptionsQueryParams,
	GetSupplyRequestsOptionsQueryResponse,
} from '../../../types/supplyRequests/GetSupplyRequestsOptions';

/**
 * @summary Опции
 * @link /api/supply-requests/options
 */
export async function getSupplyRequestsOptions(
	params?: GetSupplyRequestsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyRequestsOptionsQueryResponse>> {
	const res = await client<GetSupplyRequestsOptionsQueryResponse>({
		method: 'get',
		url: '/api/supply-requests/options',
		params,
		...options,
	});
	return res;
}
