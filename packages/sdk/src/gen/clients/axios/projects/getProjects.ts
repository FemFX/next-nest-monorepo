import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectsQueryParams,
	GetProjectsQueryResponse,
} from '../../../types/projects/GetProjects';

/**
 * @summary Список
 * @link /api/projects
 */
export async function getProjects(
	params?: GetProjectsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectsQueryResponse>> {
	const res = await client<GetProjectsQueryResponse>({
		method: 'get',
		url: '/api/projects',
		params,
		...options,
	});
	return res;
}
