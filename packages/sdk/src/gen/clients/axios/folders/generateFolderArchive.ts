import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GenerateFolderArchivePathParams,
	GenerateFolderArchiveQueryResponse,
} from '../../../types/folders/GenerateFolderArchive';

/**
 * @summary Скачать в zip
 * @link /api/folders/:id/download-zip
 */
export async function generateFolderArchive(
	id: GenerateFolderArchivePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GenerateFolderArchiveQueryResponse>> {
	const res = await client<GenerateFolderArchiveQueryResponse>({
		method: 'get',
		url: `/api/folders/${id}/download-zip`,
		...options,
	});
	return res;
}
