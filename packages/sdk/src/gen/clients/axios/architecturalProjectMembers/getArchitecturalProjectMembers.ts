import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetArchitecturalProjectMembersPathParams,
	GetArchitecturalProjectMembersQueryResponse,
} from '../../../types/architecturalProjectMembers/GetArchitecturalProjectMembers';

/**
 * @summary Список
 * @link /api/architectural-projects/:projectId/members
 */
export async function getArchitecturalProjectMembers(
	projectId: GetArchitecturalProjectMembersPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetArchitecturalProjectMembersQueryResponse>> {
	const res = await client<GetArchitecturalProjectMembersQueryResponse>({
		method: 'get',
		url: `/api/architectural-projects/${projectId}/members`,
		...options,
	});
	return res;
}
