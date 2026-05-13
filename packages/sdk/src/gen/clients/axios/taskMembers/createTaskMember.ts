import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateTaskMemberMutationRequest,
	CreateTaskMemberMutationResponse,
	CreateTaskMemberPathParams,
} from '../../../types/taskMembers/CreateTaskMember';

/**
 * @summary Создать
 * @link /api/tasks/:taskId/members
 */
export async function createTaskMember(
	taskId: CreateTaskMemberPathParams['taskId'],
	data: CreateTaskMemberMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateTaskMemberMutationResponse>> {
	const res = await client<
		CreateTaskMemberMutationResponse,
		CreateTaskMemberMutationRequest
	>({ method: 'post', url: `/api/tasks/${taskId}/members`, data, ...options });
	return res;
}
