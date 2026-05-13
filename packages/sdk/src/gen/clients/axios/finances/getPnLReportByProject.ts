import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPnLReportByProjectPathParams,
	GetPnLReportByProjectQueryResponse,
} from '../../../types/finances/GetPnLReportByProject';

/**
 * @summary Отчет о Прибылях и Убытках
 * @link /api/finances/pnl-report/:projectId
 */
export async function getPnLReportByProject(
	projectId: GetPnLReportByProjectPathParams['projectId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPnLReportByProjectQueryResponse>> {
	const res = await client<GetPnLReportByProjectQueryResponse>({
		method: 'get',
		url: `/api/finances/pnl-report/${projectId}`,
		...options,
	});
	return res;
}
