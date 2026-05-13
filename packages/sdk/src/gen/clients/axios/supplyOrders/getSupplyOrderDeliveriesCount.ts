import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyOrderDeliveriesCountQueryParams,
	GetSupplyOrderDeliveriesCountQueryResponse,
} from '../../../types/supplyOrders/GetSupplyOrderDeliveriesCount';

/**
 * @summary План поставок
 * @link /api/supply-orders/deliveries
 */
export async function getSupplyOrderDeliveriesCount(
	params?: GetSupplyOrderDeliveriesCountQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrderDeliveriesCountQueryResponse>> {
	const res = await client<GetSupplyOrderDeliveriesCountQueryResponse>({
		method: 'get',
		url: '/api/supply-orders/deliveries',
		params,
		...options,
	});
	return res;
}
