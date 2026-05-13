import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateResourceSupplierMutationRequest,
	UpdateResourceSupplierMutationResponse,
	UpdateResourceSupplierPathParams,
} from '../../../types/resourceSuppliers/UpdateResourceSupplier';

/**
 * @summary Обновить
 * @link /api/resources/:resourceId/suppliers/:supplierId
 */
export async function updateResourceSupplier(
	supplierId: UpdateResourceSupplierPathParams['supplierId'],
	resourceId: UpdateResourceSupplierPathParams['resourceId'],
	data?: UpdateResourceSupplierMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateResourceSupplierMutationResponse>> {
	const res = await client<
		UpdateResourceSupplierMutationResponse,
		UpdateResourceSupplierMutationRequest
	>({
		method: 'patch',
		url: `/api/resources/${resourceId}/suppliers/${supplierId}`,
		data,
		...options,
	});
	return res;
}
