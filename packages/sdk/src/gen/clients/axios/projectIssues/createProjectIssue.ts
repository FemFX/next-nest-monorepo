import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectIssueMutationRequest,
	CreateProjectIssueMutationResponse,
	CreateProjectIssuePathParams,
} from '../../../types/projectIssues/CreateProjectIssue';

/**
 * @summary Создать
 * @link /api/project-works/:workId/issues
 */
export async function createProjectIssue(
	workId: CreateProjectIssuePathParams['workId'],
	data: CreateProjectIssueMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectIssueMutationResponse>> {
	const res = await client<
		CreateProjectIssueMutationResponse,
		CreateProjectIssueMutationRequest
	>({
		method: 'post',
		url: `/api/project-works/${workId}/issues`,
		data,
		...options,
	});
	return res;
}
