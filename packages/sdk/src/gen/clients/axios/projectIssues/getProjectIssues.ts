import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectIssuesQueryParams,
	GetProjectIssuesQueryResponse,
} from '../../../types/projectIssues/GetProjectIssues';

/**
 * @summary Список
 * @link /api/project-issues
 */
export async function getProjectIssues(
	params?: GetProjectIssuesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectIssuesQueryResponse>> {
	const res = await client<GetProjectIssuesQueryResponse>({
		method: 'get',
		url: '/api/project-issues',
		params,
		...options,
	});
	return res;
}
