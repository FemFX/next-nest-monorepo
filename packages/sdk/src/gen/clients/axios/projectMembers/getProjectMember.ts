import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectMemberPathParams,
	GetProjectMemberQueryResponse,
} from '../../../types/projectMembers/GetProjectMember';

/**
 * @summary Найти
 * @link /api/projects/:projectId/members/:userId
 */
export async function getProjectMember(
	userId: GetProjectMemberPathParams['userId'],
	projectId: GetProjectMemberPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectMemberQueryResponse>> {
	const res = await client<GetProjectMemberQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/members/${userId}`,
		...options,
	});
	return res;
}
