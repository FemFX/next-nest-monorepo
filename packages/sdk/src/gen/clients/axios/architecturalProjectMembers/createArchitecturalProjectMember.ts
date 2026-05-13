import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateArchitecturalProjectMemberMutationRequest,
	CreateArchitecturalProjectMemberMutationResponse,
	CreateArchitecturalProjectMemberPathParams,
} from '../../../types/architecturalProjectMembers/CreateArchitecturalProjectMember';

/**
 * @summary Создать
 * @link /api/architectural-projects/:projectId/members
 */
export async function createArchitecturalProjectMember(
	projectId: CreateArchitecturalProjectMemberPathParams['projectId'],
	data: CreateArchitecturalProjectMemberMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateArchitecturalProjectMemberMutationResponse>> {
	const res = await client<
		CreateArchitecturalProjectMemberMutationResponse,
		CreateArchitecturalProjectMemberMutationRequest
	>({
		method: 'post',
		url: `/api/architectural-projects/${projectId}/members`,
		data,
		...options,
	});
	return res;
}
