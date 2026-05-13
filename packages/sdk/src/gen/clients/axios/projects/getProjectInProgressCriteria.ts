import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectInProgressCriteriaPathParams,
	GetProjectInProgressCriteriaQueryResponse,
} from '../../../types/projects/GetProjectInProgressCriteria';

/**
 * @summary Может быть начат?
 * @link /api/projects/:id/in-progress-criteria
 */
export async function getProjectInProgressCriteria(
	id: GetProjectInProgressCriteriaPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectInProgressCriteriaQueryResponse>> {
	const res = await client<GetProjectInProgressCriteriaQueryResponse>({
		method: 'get',
		url: `/api/projects/${id}/in-progress-criteria`,
		...options,
	});
	return res;
}
