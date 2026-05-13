import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateCommentMutationRequest,
	CreateCommentMutationResponse,
} from '../../../types/comments/CreateComment';

/**
 * @summary Создать
 * @link /api/comments
 */
export async function createComment(
	data: CreateCommentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateCommentMutationResponse>> {
	const res = await client<
		CreateCommentMutationResponse,
		CreateCommentMutationRequest
	>({ method: 'post', url: '/api/comments', data, ...options });
	return res;
}
