import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetArchitecturalProjectsQueryParams,
	GetArchitecturalProjectsQueryResponse,
} from '../../../types/architecturalProjects/GetArchitecturalProjects';

/**
 * @summary Список
 * @link /api/architectural-projects
 */
export async function getArchitecturalProjects(
	params?: GetArchitecturalProjectsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetArchitecturalProjectsQueryResponse>> {
	const res = await client<GetArchitecturalProjectsQueryResponse>({
		method: 'get',
		url: '/api/architectural-projects',
		params,
		...options,
	});
	return res;
}
