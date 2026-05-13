import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateArchitecturalProjectMemberMutationRequest,
	UpdateArchitecturalProjectMemberMutationResponse,
	UpdateArchitecturalProjectMemberPathParams,
} from '../../../types/architecturalProjectMembers/UpdateArchitecturalProjectMember';

/**
 * @summary Обновить
 * @link /api/architectural-projects/:projectId/members/:userId
 */
export async function updateArchitecturalProjectMember(
	userId: UpdateArchitecturalProjectMemberPathParams['userId'],
	projectId: UpdateArchitecturalProjectMemberPathParams['projectId'],
	data?: UpdateArchitecturalProjectMemberMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateArchitecturalProjectMemberMutationResponse>> {
	const res = await client<
		UpdateArchitecturalProjectMemberMutationResponse,
		UpdateArchitecturalProjectMemberMutationRequest
	>({
		method: 'patch',
		url: `/api/architectural-projects/${projectId}/members/${userId}`,
		data,
		...options,
	});
	return res;
}
