import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectMemberMutationResponse,
	DeleteProjectMemberPathParams,
} from '../../../types/projectMembers/DeleteProjectMember';

/**
 * @summary Удалить
 * @link /api/projects/:projectId/members/:userId
 */
export async function deleteProjectMember(
	userId: DeleteProjectMemberPathParams['userId'],
	projectId: DeleteProjectMemberPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectMemberMutationResponse>> {
	const res = await client<DeleteProjectMemberMutationResponse>({
		method: 'delete',
		url: `/api/projects/${projectId}/members/${userId}`,
		...options,
	});
	return res;
}
