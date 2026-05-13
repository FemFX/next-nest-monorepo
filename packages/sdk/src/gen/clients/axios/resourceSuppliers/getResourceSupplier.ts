import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetResourceSupplierPathParams,
	GetResourceSupplierQueryResponse,
} from '../../../types/resourceSuppliers/GetResourceSupplier';

/**
 * @summary Найти
 * @link /api/resources/:resourceId/suppliers/:supplierId
 */
export async function getResourceSupplier(
	supplierId: GetResourceSupplierPathParams['supplierId'],
	resourceId: GetResourceSupplierPathParams['resourceId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetResourceSupplierQueryResponse>> {
	const res = await client<GetResourceSupplierQueryResponse>({
		method: 'get',
		url: `/api/resources/${resourceId}/suppliers/${supplierId}`,
		...options,
	});
	return res;
}
