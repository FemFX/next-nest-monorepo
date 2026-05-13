import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateProjectReportMutationRequest,
	UpdateProjectReportMutationResponse,
	UpdateProjectReportPathParams,
} from '../../../types/projectReports/UpdateProjectReport';

/**
 * @summary Обновить
 * @link /api/project-reports/:id
 */
export async function updateProjectReport(
	id: UpdateProjectReportPathParams['id'],
	data?: UpdateProjectReportMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateProjectReportMutationResponse>> {
	const res = await client<
		UpdateProjectReportMutationResponse,
		UpdateProjectReportMutationRequest
	>({ method: 'patch', url: `/api/project-reports/${id}`, data, ...options });
	return res;
}
