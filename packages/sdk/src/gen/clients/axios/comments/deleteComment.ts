import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteCommentMutationResponse,
	DeleteCommentPathParams,
} from '../../../types/comments/DeleteComment';

/**
 * @summary Удалить
 * @link /api/comments/:id
 */
export async function deleteComment(
	id: DeleteCommentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteCommentMutationResponse>> {
	const res = await client<DeleteCommentMutationResponse>({
		method: 'delete',
		url: `/api/comments/${id}`,
		...options,
	});
	return res;
}
