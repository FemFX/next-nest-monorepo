import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateSupplyOrderMutationRequest,
	CreateSupplyOrderMutationResponse,
} from '../../../types/supplyOrders/CreateSupplyOrder';

/**
 * @summary Создать
 * @link /api/supply-orders
 */
export async function createSupplyOrder(
	data: CreateSupplyOrderMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateSupplyOrderMutationResponse>> {
	const res = await client<
		CreateSupplyOrderMutationResponse,
		CreateSupplyOrderMutationRequest
	>({ method: 'post', url: '/api/supply-orders', data, ...options });
	return res;
}
