import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectWorkOptionsQueryParams,
	GetProjectWorkOptionsQueryResponse,
} from '../../../types/projectsWorks/GetProjectWorkOptions';

/**
 * @summary Опции
 * @link /api/project-works/options
 */
export async function getProjectWorkOptions(
	params?: GetProjectWorkOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectWorkOptionsQueryResponse>> {
	const res = await client<GetProjectWorkOptionsQueryResponse>({
		method: 'get',
		url: '/api/project-works/options',
		params,
		...options,
	});
	return res;
}
