import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetTrashObjectsQueryResponse } from '../../../types/storage/GetTrashObjects';

/**
 * @summary Корзина
 * @link /api/storage/trash-items
 */
export async function getTrashObjects(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTrashObjectsQueryResponse>> {
	const res = await client<GetTrashObjectsQueryResponse>({
		method: 'get',
		url: '/api/storage/trash-items',
		...options,
	});
	return res;
}
