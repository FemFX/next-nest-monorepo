import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyOrderPathParams,
	GetSupplyOrderQueryResponse,
} from '../../../types/supplyOrders/GetSupplyOrder';

/**
 * @summary Найти
 * @link /api/supply-orders/:id
 */
export async function getSupplyOrder(
	id: GetSupplyOrderPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrderQueryResponse>> {
	const res = await client<GetSupplyOrderQueryResponse>({
		method: 'get',
		url: `/api/supply-orders/${id}`,
		...options,
	});
	return res;
}
