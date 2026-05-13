import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetArchitecturalProjectMemberPathParams,
	GetArchitecturalProjectMemberQueryResponse,
} from '../../../types/architecturalProjectMembers/GetArchitecturalProjectMember';

/**
 * @summary Найти
 * @link /api/architectural-projects/:projectId/members/:userId
 */
export async function getArchitecturalProjectMember(
	userId: GetArchitecturalProjectMemberPathParams['userId'],
	projectId: GetArchitecturalProjectMemberPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetArchitecturalProjectMemberQueryResponse>> {
	const res = await client<GetArchitecturalProjectMemberQueryResponse>({
		method: 'get',
		url: `/api/architectural-projects/${projectId}/members/${userId}`,
		...options,
	});
	return res;
}
