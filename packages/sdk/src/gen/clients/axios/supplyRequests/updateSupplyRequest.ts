import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateSupplyRequestMutationRequest,
	UpdateSupplyRequestMutationResponse,
	UpdateSupplyRequestPathParams,
} from '../../../types/supplyRequests/UpdateSupplyRequest';

/**
 * @summary Обновить
 * @link /api/supply-requests/:id
 */
export async function updateSupplyRequest(
	id: UpdateSupplyRequestPathParams['id'],
	data?: UpdateSupplyRequestMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateSupplyRequestMutationResponse>> {
	const res = await client<
		UpdateSupplyRequestMutationResponse,
		UpdateSupplyRequestMutationRequest
	>({ method: 'patch', url: `/api/supply-requests/${id}`, data, ...options });
	return res;
}
