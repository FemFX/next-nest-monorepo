import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateFolderMutationRequest,
	UpdateFolderMutationResponse,
	UpdateFolderPathParams,
} from '../../../types/folders/UpdateFolder';

/**
 * @summary Обновить
 * @link /api/folders/:id
 */
export async function updateFolder(
	id: UpdateFolderPathParams['id'],
	data?: UpdateFolderMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateFolderMutationResponse>> {
	const res = await client<
		UpdateFolderMutationResponse,
		UpdateFolderMutationRequest
	>({ method: 'patch', url: `/api/folders/${id}`, data, ...options });
	return res;
}
