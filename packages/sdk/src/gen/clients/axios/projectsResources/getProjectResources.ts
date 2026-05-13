import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectResourcesQueryParams,
	GetProjectResourcesQueryResponse,
} from '../../../types/projectsResources/GetProjectResources';

/**
 * @summary Список
 * @link /api/project-resources
 */
export async function getProjectResources(
	params?: GetProjectResourcesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectResourcesQueryResponse>> {
	const res = await client<GetProjectResourcesQueryResponse>({
		method: 'get',
		url: '/api/project-resources',
		params,
		...options,
	});
	return res;
}
