import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateSupplyOrderMutationRequest,
	UpdateSupplyOrderMutationResponse,
	UpdateSupplyOrderPathParams,
} from '../../../types/supplyOrders/UpdateSupplyOrder';

/**
 * @summary Обновить
 * @link /api/supply-orders/:id
 */
export async function updateSupplyOrder(
	id: UpdateSupplyOrderPathParams['id'],
	data?: UpdateSupplyOrderMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateSupplyOrderMutationResponse>> {
	const res = await client<
		UpdateSupplyOrderMutationResponse,
		UpdateSupplyOrderMutationRequest
	>({ method: 'patch', url: `/api/supply-orders/${id}`, data, ...options });
	return res;
}
