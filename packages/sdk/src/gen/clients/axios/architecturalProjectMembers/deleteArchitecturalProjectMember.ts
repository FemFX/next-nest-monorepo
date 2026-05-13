import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteArchitecturalProjectMemberMutationResponse,
	DeleteArchitecturalProjectMemberPathParams,
} from '../../../types/architecturalProjectMembers/DeleteArchitecturalProjectMember';

/**
 * @summary Удалить
 * @link /api/architectural-projects/:projectId/members/:userId
 */
export async function deleteArchitecturalProjectMember(
	userId: DeleteArchitecturalProjectMemberPathParams['userId'],
	projectId: DeleteArchitecturalProjectMemberPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteArchitecturalProjectMemberMutationResponse>> {
	const res = await client<DeleteArchitecturalProjectMemberMutationResponse>({
		method: 'delete',
		url: `/api/architectural-projects/${projectId}/members/${userId}`,
		...options,
	});
	return res;
}
