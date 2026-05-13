import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteSupplyRequestMutationResponse,
	DeleteSupplyRequestPathParams,
} from '../../../types/supplyRequests/DeleteSupplyRequest';

/**
 * @summary Удалить
 * @link /api/supply-requests/:id
 */
export async function deleteSupplyRequest(
	id: DeleteSupplyRequestPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteSupplyRequestMutationResponse>> {
	const res = await client<DeleteSupplyRequestMutationResponse>({
		method: 'delete',
		url: `/api/supply-requests/${id}`,
		...options,
	});
	return res;
}
