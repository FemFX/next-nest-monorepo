import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateSupplyRequestMutationRequest,
	CreateSupplyRequestMutationResponse,
} from '../../../types/supplyRequests/CreateSupplyRequest';

/**
 * @summary Создать
 * @link /api/supply-requests
 */
export async function createSupplyRequest(
	data: CreateSupplyRequestMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateSupplyRequestMutationResponse>> {
	const res = await client<
		CreateSupplyRequestMutationResponse,
		CreateSupplyRequestMutationRequest
	>({ method: 'post', url: '/api/supply-requests', data, ...options });
	return res;
}
