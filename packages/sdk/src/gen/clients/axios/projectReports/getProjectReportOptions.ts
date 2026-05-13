import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectReportOptionsQueryParams,
	GetProjectReportOptionsQueryResponse,
} from '../../../types/projectReports/GetProjectReportOptions';

/**
 * @summary Опции
 * @link /api/project-reports/options
 */
export async function getProjectReportOptions(
	params?: GetProjectReportOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectReportOptionsQueryResponse>> {
	const res = await client<GetProjectReportOptionsQueryResponse>({
		method: 'get',
		url: '/api/project-reports/options',
		params,
		...options,
	});
	return res;
}
