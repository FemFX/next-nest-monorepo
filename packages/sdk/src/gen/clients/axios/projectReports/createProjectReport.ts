import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateProjectReportMutationRequest,
	CreateProjectReportMutationResponse,
	CreateProjectReportPathParams,
} from '../../../types/projectReports/CreateProjectReport';

/**
 * @summary Создать
 * @link /api/projects/:projectId/reports
 */
export async function createProjectReport(
	projectId: CreateProjectReportPathParams['projectId'],
	data: CreateProjectReportMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateProjectReportMutationResponse>> {
	const res = await client<
		CreateProjectReportMutationResponse,
		CreateProjectReportMutationRequest
	>({
		method: 'post',
		url: `/api/projects/${projectId}/reports`,
		data,
		...options,
	});
	return res;
}
