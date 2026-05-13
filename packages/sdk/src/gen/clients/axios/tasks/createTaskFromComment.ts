import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTaskFromCommentMutationRequest,
	CreateTaskFromCommentMutationResponse,
	CreateTaskFromCommentPathParams,
} from '../../../types/tasks/CreateTaskFromComment';

/**
 * @summary Создать из комментария
 * @link /api/tasks/from-comment/:commentId
 */
export async function createTaskFromComment(
	commentId: CreateTaskFromCommentPathParams['commentId'],
	data: CreateTaskFromCommentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTaskFromCommentMutationResponse>> {
	const res = await client<
		CreateTaskFromCommentMutationResponse,
		CreateTaskFromCommentMutationRequest
	>({
		method: 'post',
		url: `/api/tasks/from-comment/${commentId}`,
		data,
		...options,
	});
	return res;
}
