import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateFoldersMutationRequest,
	UpdateFoldersMutationResponse,
} from '../../../types/folders/UpdateFolders';

/**
 * @summary Обновить несколько
 * @link /api/folders/bulk
 */
export async function updateFolders(
	data: UpdateFoldersMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateFoldersMutationResponse>> {
	const res = await client<
		UpdateFoldersMutationResponse,
		UpdateFoldersMutationRequest
	>({ method: 'patch', url: '/api/folders/bulk', data, ...options });
	return res;
}
