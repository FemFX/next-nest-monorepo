import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ViewStorageObjectPathParams,
	ViewStorageObjectQueryResponse,
} from '../../../types/storage/ViewStorageObject';

/**
 * @summary Просмотр
 * @link /api/storage/view/:id
 */
export async function viewStorageObject(
	id: ViewStorageObjectPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ViewStorageObjectQueryResponse>> {
	const res = await client<ViewStorageObjectQueryResponse>({
		method: 'get',
		url: `/api/storage/view/${id}`,
		...options,
	});
	return res;
}
