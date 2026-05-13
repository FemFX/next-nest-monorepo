import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateCommentMutationRequest,
	UpdateCommentMutationResponse,
	UpdateCommentPathParams,
} from '../../../types/comments/UpdateComment';

/**
 * @summary Обновить
 * @link /api/comments/:id
 */
export async function updateComment(
	id: UpdateCommentPathParams['id'],
	data?: UpdateCommentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateCommentMutationResponse>> {
	const res = await client<
		UpdateCommentMutationResponse,
		UpdateCommentMutationRequest
	>({ method: 'patch', url: `/api/comments/${id}`, data, ...options });
	return res;
}
