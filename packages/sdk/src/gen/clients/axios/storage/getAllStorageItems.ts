import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetAllStorageItemsQueryResponse } from '../../../types/storage/GetAllStorageItems';

/**
 * @summary Глобальное хранилище
 * @link /api/storage/all-items
 */
export async function getAllStorageItems(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetAllStorageItemsQueryResponse>> {
	const res = await client<GetAllStorageItemsQueryResponse>({
		method: 'get',
		url: '/api/storage/all-items',
		...options,
	});
	return res;
}
