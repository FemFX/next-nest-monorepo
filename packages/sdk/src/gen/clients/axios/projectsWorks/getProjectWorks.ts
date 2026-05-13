import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectWorksQueryParams,
	GetProjectWorksQueryResponse,
} from '../../../types/projectsWorks/GetProjectWorks';

/**
 * @summary Список
 * @link /api/project-works
 */
export async function getProjectWorks(
	params?: GetProjectWorksQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectWorksQueryResponse>> {
	const res = await client<GetProjectWorksQueryResponse>({
		method: 'get',
		url: '/api/project-works',
		params,
		...options,
	});
	return res;
}
