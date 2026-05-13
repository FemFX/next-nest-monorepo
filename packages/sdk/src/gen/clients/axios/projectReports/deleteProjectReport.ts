import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteProjectReportMutationResponse,
	DeleteProjectReportPathParams,
} from '../../../types/projectReports/DeleteProjectReport';

/**
 * @summary Удалить
 * @link /api/project-reports/:id
 */
export async function deleteProjectReport(
	id: DeleteProjectReportPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteProjectReportMutationResponse>> {
	const res = await client<DeleteProjectReportMutationResponse>({
		method: 'delete',
		url: `/api/project-reports/${id}`,
		...options,
	});
	return res;
}
