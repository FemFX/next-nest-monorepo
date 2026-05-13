import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteTaskMemberMutationResponse,
	DeleteTaskMemberPathParams,
} from '../../../types/taskMembers/DeleteTaskMember';

/**
 * @summary Удалить
 * @link /api/tasks/:taskId/members/:userId
 */
export async function deleteTaskMember(
	userId: DeleteTaskMemberPathParams['userId'],
	taskId: DeleteTaskMemberPathParams['taskId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteTaskMemberMutationResponse>> {
	const res = await client<DeleteTaskMemberMutationResponse>({
		method: 'delete',
		url: `/api/tasks/${taskId}/members/${userId}`,
		...options,
	});
	return res;
}
