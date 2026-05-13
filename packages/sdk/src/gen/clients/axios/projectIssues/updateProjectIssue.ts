import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectIssueMutationRequest,
	UpdateProjectIssueMutationResponse,
	UpdateProjectIssuePathParams,
} from '../../../types/projectIssues/UpdateProjectIssue';

/**
 * @summary Обновить
 * @link /api/project-issues/:id
 */
export async function updateProjectIssue(
	id: UpdateProjectIssuePathParams['id'],
	data?: UpdateProjectIssueMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectIssueMutationResponse>> {
	const res = await client<
		UpdateProjectIssueMutationResponse,
		UpdateProjectIssueMutationRequest
	>({ method: 'patch', url: `/api/project-issues/${id}`, data, ...options });
	return res;
}
