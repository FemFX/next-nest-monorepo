import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFolderPathParams,
	GetFolderQueryResponse,
} from '../../../types/folders/GetFolder';

/**
 * @summary Найти
 * @link /api/folders/:id
 */
export async function getFolder(
	id: GetFolderPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFolderQueryResponse>> {
	const res = await client<GetFolderQueryResponse>({
		method: 'get',
		url: `/api/folders/${id}`,
		...options,
	});
	return res;
}
