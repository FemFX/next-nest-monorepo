import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateTaskMembersMutationRequest,
	UpdateTaskMembersMutationResponse,
} from '../../../types/taskMembers/UpdateTaskMembers';

/**
 * @summary Обновить
 * @link /api/tasks/members/bulk
 */
export async function updateTaskMembers(
	data: UpdateTaskMembersMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateTaskMembersMutationResponse>> {
	const res = await client<
		UpdateTaskMembersMutationResponse,
		UpdateTaskMembersMutationRequest
	>({ method: 'patch', url: '/api/tasks/members/bulk', data, ...options });
	return res;
}
