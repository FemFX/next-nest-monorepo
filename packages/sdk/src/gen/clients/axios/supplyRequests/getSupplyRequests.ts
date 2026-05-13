import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyRequestsQueryParams,
	GetSupplyRequestsQueryResponse,
} from '../../../types/supplyRequests/GetSupplyRequests';

/**
 * @summary Список
 * @link /api/supply-requests
 */
export async function getSupplyRequests(
	params?: GetSupplyRequestsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyRequestsQueryResponse>> {
	const res = await client<GetSupplyRequestsQueryResponse>({
		method: 'get',
		url: '/api/supply-requests',
		params,
		...options,
	});
	return res;
}
