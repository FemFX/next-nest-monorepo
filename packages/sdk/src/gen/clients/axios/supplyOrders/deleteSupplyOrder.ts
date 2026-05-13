import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteSupplyOrderMutationResponse,
	DeleteSupplyOrderPathParams,
} from '../../../types/supplyOrders/DeleteSupplyOrder';

/**
 * @summary Удалить
 * @link /api/supply-orders/:id
 */
export async function deleteSupplyOrder(
	id: DeleteSupplyOrderPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteSupplyOrderMutationResponse>> {
	const res = await client<DeleteSupplyOrderMutationResponse>({
		method: 'delete',
		url: `/api/supply-orders/${id}`,
		...options,
	});
	return res;
}
