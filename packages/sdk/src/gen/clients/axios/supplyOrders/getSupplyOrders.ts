import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyOrdersQueryParams,
	GetSupplyOrdersQueryResponse,
} from '../../../types/supplyOrders/GetSupplyOrders';

/**
 * @summary Список
 * @link /api/supply-orders
 */
export async function getSupplyOrders(
	params?: GetSupplyOrdersQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrdersQueryResponse>> {
	const res = await client<GetSupplyOrdersQueryResponse>({
		method: 'get',
		url: '/api/supply-orders',
		params,
		...options,
	});
	return res;
}
