import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteSupplyOrderItemMutationResponse,
	DeleteSupplyOrderItemPathParams,
} from '../../../types/supplyOrderItems/DeleteSupplyOrderItem';

/**
 * @summary Удалить
 * @link /api/supply-order-items/:id
 */
export async function deleteSupplyOrderItem(
	id: DeleteSupplyOrderItemPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteSupplyOrderItemMutationResponse>> {
	const res = await client<DeleteSupplyOrderItemMutationResponse>({
		method: 'delete',
		url: `/api/supply-order-items/${id}`,
		...options,
	});
	return res;
}
