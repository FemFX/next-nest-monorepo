import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyOrderItemPathParams,
	GetSupplyOrderItemQueryResponse,
} from '../../../types/supplyOrderItems/GetSupplyOrderItem';

/**
 * @summary Найти
 * @link /api/supply-order-items/:id
 */
export async function getSupplyOrderItem(
	id: GetSupplyOrderItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrderItemQueryResponse>> {
	const res = await client<GetSupplyOrderItemQueryResponse>({
		method: 'get',
		url: `/api/supply-order-items/${id}`,
		...options,
	});
	return res;
}
