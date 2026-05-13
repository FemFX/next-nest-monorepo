import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderStorageItemsMutationRequest,
	ReorderStorageItemsMutationResponse,
} from '../../../types/storage/ReorderStorageItems';

/**
 * @summary Отсортировать
 * @link /api/storage/reorder
 */
export async function reorderStorageItems(
	data?: ReorderStorageItemsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderStorageItemsMutationResponse>> {
	const res = await client<
		ReorderStorageItemsMutationResponse,
		ReorderStorageItemsMutationRequest
	>({ method: 'post', url: '/api/storage/reorder', data, ...options });
	return res;
}
