import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyOrderItemsPathParams,
	GetSupplyOrderItemsQueryResponse,
} from '../../../types/supplyOrderItems/GetSupplyOrderItems';

/**
 * @summary Список
 * @link /api/supply-orders/:id/items
 */
export async function getSupplyOrderItems(
	id: GetSupplyOrderItemsPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrderItemsQueryResponse>> {
	const res = await client<GetSupplyOrderItemsQueryResponse>({
		method: 'get',
		url: `/api/supply-orders/${id}/items`,
		...options,
	});
	return res;
}
