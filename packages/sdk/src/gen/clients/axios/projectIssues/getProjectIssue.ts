import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectIssuePathParams,
	GetProjectIssueQueryResponse,
} from '../../../types/projectIssues/GetProjectIssue';

/**
 * @summary Найти
 * @link /api/project-issues/:id
 */
export async function getProjectIssue(
	id: GetProjectIssuePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectIssueQueryResponse>> {
	const res = await client<GetProjectIssueQueryResponse>({
		method: 'get',
		url: `/api/project-issues/${id}`,
		...options,
	});
	return res;
}
