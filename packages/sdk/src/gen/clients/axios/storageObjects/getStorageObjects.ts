import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetStorageObjectsQueryResponse } from '../../../types/storageObjects/GetStorageObjects';

/**
 * @summary Список
 * @link /api/storage/objects
 */
export async function getStorageObjects(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStorageObjectsQueryResponse>> {
	const res = await client<GetStorageObjectsQueryResponse>({
		method: 'get',
		url: '/api/storage/objects',
		...options,
	});
	return res;
}
