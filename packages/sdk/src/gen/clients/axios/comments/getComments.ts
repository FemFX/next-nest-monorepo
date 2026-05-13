import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCommentsQueryParams,
	GetCommentsQueryResponse,
} from '../../../types/comments/GetComments';

/**
 * @summary Список
 * @link /api/comments
 */
export async function getComments(
	params?: GetCommentsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCommentsQueryResponse>> {
	const res = await client<GetCommentsQueryResponse>({
		method: 'get',
		url: '/api/comments',
		params,
		...options,
	});
	return res;
}
