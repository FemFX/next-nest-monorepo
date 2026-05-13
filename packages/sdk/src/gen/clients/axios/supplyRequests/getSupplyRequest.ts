import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyRequestPathParams,
	GetSupplyRequestQueryResponse,
} from '../../../types/supplyRequests/GetSupplyRequest';

/**
 * @summary Найти
 * @link /api/supply-requests/:id
 */
export async function getSupplyRequest(
	id: GetSupplyRequestPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyRequestQueryResponse>> {
	const res = await client<GetSupplyRequestQueryResponse>({
		method: 'get',
		url: `/api/supply-requests/${id}`,
		...options,
	});
	return res;
}
