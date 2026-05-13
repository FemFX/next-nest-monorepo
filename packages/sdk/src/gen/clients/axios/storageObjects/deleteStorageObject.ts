import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteStorageObjectMutationResponse,
	DeleteStorageObjectPathParams,
} from '../../../types/storageObjects/DeleteStorageObject';

/**
 * @summary Удалить
 * @link /api/storage/objects/:id
 */
export async function deleteStorageObject(
	id: DeleteStorageObjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteStorageObjectMutationResponse>> {
	const res = await client<DeleteStorageObjectMutationResponse>({
		method: 'delete',
		url: `/api/storage/objects/${id}`,
		...options,
	});
	return res;
}
