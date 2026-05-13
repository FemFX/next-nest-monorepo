import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CopyFolderMutationRequest,
	CopyFolderMutationResponse,
	CopyFolderPathParams,
} from '../../../types/folders/CopyFolder';

/**
 * @summary Копировать
 * @link /api/folders/:id/copy
 */
export async function copyFolder(
	id: CopyFolderPathParams['id'],
	data: CopyFolderMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CopyFolderMutationResponse>> {
	const res = await client<
		CopyFolderMutationResponse,
		CopyFolderMutationRequest
	>({ method: 'post', url: `/api/folders/${id}/copy`, data, ...options });
	return res;
}
