import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFilesQueryParams,
	GetFilesQueryResponse,
} from '../../../types/files/GetFiles';

/**
 * @summary Список
 * @link /api/files
 */
export async function getFiles(
	params?: GetFilesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFilesQueryResponse>> {
	const res = await client<GetFilesQueryResponse>({
		method: 'get',
		url: '/api/files',
		params,
		...options,
	});
	return res;
}
