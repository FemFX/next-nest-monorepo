import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectMemberMutationRequest,
	CreateProjectMemberMutationResponse,
	CreateProjectMemberPathParams,
} from '../../../types/projectMembers/CreateProjectMember';

/**
 * @summary Создать
 * @link /api/projects/:projectId/members
 */
export async function createProjectMember(
	projectId: CreateProjectMemberPathParams['projectId'],
	data: CreateProjectMemberMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectMemberMutationResponse>> {
	const res = await client<
		CreateProjectMemberMutationResponse,
		CreateProjectMemberMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/members`,
		data,
		...options,
	});
	return res;
}
