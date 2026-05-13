import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectMembersPathParams,
	GetProjectMembersQueryResponse,
} from '../../../types/projectMembers/GetProjectMembers';

/**
 * @summary Список
 * @link /api/projects/:projectId/members
 */
export async function getProjectMembers(
	projectId: GetProjectMembersPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectMembersQueryResponse>> {
	const res = await client<GetProjectMembersQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/members`,
		...options,
	});
	return res;
}
