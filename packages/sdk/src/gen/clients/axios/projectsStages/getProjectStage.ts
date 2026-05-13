import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectStagePathParams,
	GetProjectStageQueryResponse,
} from '../../../types/projectsStages/GetProjectStage';

/**
 * @summary Найти
 * @link /api/project-stages/:id
 */
export async function getProjectStage(
	id: GetProjectStagePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectStageQueryResponse>> {
	const res = await client<GetProjectStageQueryResponse>({
		method: 'get',
		url: `/api/project-stages/${id}`,
		...options,
	});
	return res;
}
