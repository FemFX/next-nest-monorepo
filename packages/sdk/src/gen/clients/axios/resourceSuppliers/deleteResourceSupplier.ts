import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteResourceSupplierMutationResponse,
	DeleteResourceSupplierPathParams,
} from '../../../types/resourceSuppliers/DeleteResourceSupplier';

/**
 * @summary Удалить
 * @link /api/resources/:resourceId/suppliers/:supplierId
 */
export async function deleteResourceSupplier(
	supplierId: DeleteResourceSupplierPathParams['supplierId'],
	resourceId: DeleteResourceSupplierPathParams['resourceId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteResourceSupplierMutationResponse>> {
	const res = await client<DeleteResourceSupplierMutationResponse>({
		method: 'delete',
		url: `/api/resources/${resourceId}/suppliers/${supplierId}`,
		...options,
	});
	return res;
}
