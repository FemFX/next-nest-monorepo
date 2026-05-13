import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectStagesPathParams,
	GetProjectStagesQueryResponse,
} from '../../../types/projectsStages/GetProjectStages';

/**
 * @summary Список
 * @link /api/projects/:projectId/stages
 */
export async function getProjectStages(
	projectId: GetProjectStagesPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectStagesQueryResponse>> {
	const res = await client<GetProjectStagesQueryResponse>({
		method: 'get',
		url: `/api/projects/${projectId}/stages`,
		...options,
	});
	return res;
}
