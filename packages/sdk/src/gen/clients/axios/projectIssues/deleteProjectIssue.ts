import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectIssueMutationResponse,
	DeleteProjectIssuePathParams,
} from '../../../types/projectIssues/DeleteProjectIssue';

/**
 * @summary Удалить
 * @link /api/project-issues/:id
 */
export async function deleteProjectIssue(
	id: DeleteProjectIssuePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectIssueMutationResponse>> {
	const res = await client<DeleteProjectIssueMutationResponse>({
		method: 'delete',
		url: `/api/project-issues/${id}`,
		...options,
	});
	return res;
}
