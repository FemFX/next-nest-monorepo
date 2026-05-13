import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFoldersQueryParams,
	GetFoldersQueryResponse,
} from '../../../types/folders/GetFolders';

/**
 * @summary Список
 * @link /api/folders
 */
export async function getFolders(
	params?: GetFoldersQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFoldersQueryResponse>> {
	const res = await client<GetFoldersQueryResponse>({
		method: 'get',
		url: '/api/folders',
		params,
		...options,
	});
	return res;
}
