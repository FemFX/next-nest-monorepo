import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectFolderIdPathParams,
	GetProjectFolderIdQueryResponse,
} from '../../../types/projects/GetProjectFolderId';

/**
 * @summary Id папки
 * @link /api/projects/:id/folderId
 */
export async function getProjectFolderId(
	id: GetProjectFolderIdPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectFolderIdQueryResponse>> {
	const res = await client<GetProjectFolderIdQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}/folderId`,
		...options,
	});
	return res;
}
