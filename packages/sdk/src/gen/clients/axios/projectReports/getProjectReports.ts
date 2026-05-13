import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectReportsQueryParams,
	GetProjectReportsQueryResponse,
} from '../../../types/projectReports/GetProjectReports';

/**
 * @summary Список
 * @link /api/project-reports
 */
export async function getProjectReports(
	params?: GetProjectReportsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectReportsQueryResponse>> {
	const res = await client<GetProjectReportsQueryResponse>({
		method: 'get',
		url: '/api/project-reports',
		params,
		...options,
	});
	return res;
}
