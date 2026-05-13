import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFilePathParams,
	GetFileQueryResponse,
} from '../../../types/files/GetFile';

/**
 * @summary Найти
 * @link /api/files/:id
 */
export async function getFile(
	id: GetFilePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFileQueryResponse>> {
	const res = await client<GetFileQueryResponse>({
		method: 'get',
		url: `/api/files/${id}`,
		...options,
	});
	return res;
}
