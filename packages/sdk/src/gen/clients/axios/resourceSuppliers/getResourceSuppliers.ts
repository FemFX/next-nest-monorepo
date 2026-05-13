import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetResourceSuppliersPathParams,
	GetResourceSuppliersQueryResponse,
} from '../../../types/resourceSuppliers/GetResourceSuppliers';

/**
 * @summary Список
 * @link /api/resources/:resourceId/suppliers
 */
export async function getResourceSuppliers(
	resourceId: GetResourceSuppliersPathParams['resourceId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetResourceSuppliersQueryResponse>> {
	const res = await client<GetResourceSuppliersQueryResponse>({
		method: 'get',
		url: `/api/resources/${resourceId}/suppliers`,
		...options,
	});
	return res;
}
