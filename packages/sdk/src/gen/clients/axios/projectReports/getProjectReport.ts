import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetProjectReportPathParams,
	GetProjectReportQueryResponse,
} from '../../../types/projectReports/GetProjectReport';

/**
 * @summary Найти
 * @link /api/project-reports/:id
 */
export async function getProjectReport(
	id: GetProjectReportPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetProjectReportQueryResponse>> {
	const res = await client<GetProjectReportQueryResponse>({
		method: 'get',
		url: `/api/project-reports/${id}`,
		...options,
	});
	return res;
}
