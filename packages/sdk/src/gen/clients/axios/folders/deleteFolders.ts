import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteFoldersMutationRequest,
	DeleteFoldersMutationResponse,
} from '../../../types/folders/DeleteFolders';

/**
 * @summary Удалить несколько
 * @link /api/folders/bulk/delete
 */
export async function deleteFolders(
	data: DeleteFoldersMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteFoldersMutationResponse>> {
	const res = await client<
		DeleteFoldersMutationResponse,
		DeleteFoldersMutationRequest
	>({ method: 'delete', url: '/api/folders/bulk/delete', data, ...options });
	return res;
}
