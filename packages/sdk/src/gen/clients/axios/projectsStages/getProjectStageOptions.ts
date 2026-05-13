import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectStageOptionsQueryParams,
	GetProjectStageOptionsQueryResponse,
} from '../../../types/projectsStages/GetProjectStageOptions';

/**
 * @summary Опции
 * @link /api/project-stages/options
 */
export async function getProjectStageOptions(
	params?: GetProjectStageOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectStageOptionsQueryResponse>> {
	const res = await client<GetProjectStageOptionsQueryResponse>({
		method: 'get',
		url: '/api/project-stages/options',
		params,
		...options,
	});
	return res;
}
