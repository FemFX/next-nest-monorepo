import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetSupplyOrderDeliveryEventsQueryResponse } from '../../../types/supplyOrders/GetSupplyOrderDeliveryEvents';

/**
 * @summary Даты поставок
 * @link /api/supply-orders/events
 */
export async function getSupplyOrderDeliveryEvents(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrderDeliveryEventsQueryResponse>> {
	const res = await client<GetSupplyOrderDeliveryEventsQueryResponse>({
		method: 'get',
		url: '/api/supply-orders/events',
		...options,
	});
	return res;
}
