import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCommentPathParams,
	GetCommentQueryResponse,
} from '../../../types/comments/GetComment';

/**
 * @summary Найти
 * @link /api/comments/:id
 */
export async function getComment(
	id: GetCommentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCommentQueryResponse>> {
	const res = await client<GetCommentQueryResponse>({
		method: 'get',
		url: `/api/comments/${id}`,
		...options,
	});
	return res;
}
