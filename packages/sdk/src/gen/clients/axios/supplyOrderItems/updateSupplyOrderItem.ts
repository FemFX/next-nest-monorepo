import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateSupplyOrderItemMutationRequest,
	UpdateSupplyOrderItemMutationResponse,
	UpdateSupplyOrderItemPathParams,
} from '../../../types/supplyOrderItems/UpdateSupplyOrderItem';

/**
 * @summary Обновить
 * @link /api/supply-order-items/:id
 */
export async function updateSupplyOrderItem(
	id: UpdateSupplyOrderItemPathParams['id'],
	data?: UpdateSupplyOrderItemMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateSupplyOrderItemMutationResponse>> {
	const res = await client<
		UpdateSupplyOrderItemMutationResponse,
		UpdateSupplyOrderItemMutationRequest
	>({
		method: 'patch',
		url: `/api/supply-order-items/${id}`,
		data,
		...options,
	});
	return res;
}
