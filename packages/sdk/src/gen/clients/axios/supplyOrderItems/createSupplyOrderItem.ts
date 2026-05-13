import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateSupplyOrderItemMutationRequest,
	CreateSupplyOrderItemMutationResponse,
	CreateSupplyOrderItemPathParams,
} from '../../../types/supplyOrderItems/CreateSupplyOrderItem';

/**
 * @summary Создать
 * @link /api/supply-orders/:id/items
 */
export async function createSupplyOrderItem(
	id: CreateSupplyOrderItemPathParams['id'],
	data: CreateSupplyOrderItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateSupplyOrderItemMutationResponse>> {
	const res = await client<
		CreateSupplyOrderItemMutationResponse,
		CreateSupplyOrderItemMutationRequest
	>({
		method: 'post',
		url: `/api/supply-orders/${id}/items`,
		data,
		...options,
	});
	return res;
}
