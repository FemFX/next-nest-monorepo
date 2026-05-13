import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTaskMemberMutationRequest,
	UpdateTaskMemberMutationResponse,
	UpdateTaskMemberPathParams,
} from '../../../types/taskMembers/UpdateTaskMember';

/**
 * @summary Обновить
 * @link /api/tasks/:taskId/members/:userId
 */
export async function updateTaskMember(
	userId: UpdateTaskMemberPathParams['userId'],
	taskId: UpdateTaskMemberPathParams['taskId'],
	data?: UpdateTaskMemberMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTaskMemberMutationResponse>> {
	const res = await client<
		UpdateTaskMemberMutationResponse,
		UpdateTaskMemberMutationRequest
	>({
		method: 'patch',
		url: `/api/tasks/${taskId}/members/${userId}`,
		data,
		...options,
	});
	return res;
}
