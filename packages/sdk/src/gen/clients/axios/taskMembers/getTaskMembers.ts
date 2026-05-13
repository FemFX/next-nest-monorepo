import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetTaskMembersPathParams,
	GetTaskMembersQueryResponse,
} from '../../../types/taskMembers/GetTaskMembers';

/**
 * @summary Список
 * @link /api/tasks/:taskId/members
 */
export async function getTaskMembers(
	taskId: GetTaskMembersPathParams['taskId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetTaskMembersQueryResponse>> {
	const res = await client<GetTaskMembersQueryResponse>({
		method: 'get',
		url: `/api/tasks/${taskId}/members`,
		...options,
	});
	return res;
}
