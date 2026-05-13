import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteFolderMutationResponse,
	DeleteFolderPathParams,
} from '../../../types/folders/DeleteFolder';

/**
 * @summary Удалить
 * @link /api/folders/:id
 */
export async function deleteFolder(
	id: DeleteFolderPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteFolderMutationResponse>> {
	const res = await client<DeleteFolderMutationResponse>({
		method: 'delete',
		url: `/api/folders/${id}`,
		...options,
	});
	return res;
}
