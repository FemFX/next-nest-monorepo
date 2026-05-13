import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetStorageObjectPathParams,
	GetStorageObjectQueryResponse,
} from '../../../types/storageObjects/GetStorageObject';

/**
 * @summary Найти
 * @link /api/storage/objects/:id
 */
export async function getStorageObject(
	id: GetStorageObjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStorageObjectQueryResponse>> {
	const res = await client<GetStorageObjectQueryResponse>({
		method: 'get',
		url: `/api/storage/objects/${id}`,
		...options,
	});
	return res;
}
