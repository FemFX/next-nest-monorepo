import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetStorageItemsQueryParams,
	GetStorageItemsQueryResponse,
} from '../../../types/storage/GetStorageItems';

/**
 * @summary Список
 * @link /api/storage
 */
export async function getStorageItems(
	params?: GetStorageItemsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetStorageItemsQueryResponse>> {
	const res = await client<GetStorageItemsQueryResponse>({
		method: 'get',
		url: '/api/storage',
		params,
		...options,
	});
	return res;
}
