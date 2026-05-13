import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateResourceSupplierMutationRequest,
	CreateResourceSupplierMutationResponse,
	CreateResourceSupplierPathParams,
} from '../../../types/resourceSuppliers/CreateResourceSupplier';

/**
 * @summary Создать
 * @link /api/resources/:resourceId/suppliers
 */
export async function createResourceSupplier(
	resourceId: CreateResourceSupplierPathParams['resourceId'],
	data: CreateResourceSupplierMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateResourceSupplierMutationResponse>> {
	const res = await client<
		CreateResourceSupplierMutationResponse,
		CreateResourceSupplierMutationRequest
	>({
		method: 'post',
		url: `/api/resources/${resourceId}/suppliers`,
		data,
		...options,
	});
	return res;
}
