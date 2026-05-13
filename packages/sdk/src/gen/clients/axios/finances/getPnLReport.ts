import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPnLReportQueryParams,
	GetPnLReportQueryResponse,
} from '../../../types/finances/GetPnLReport';

/**
 * @summary Отчет о Прибылях и Убытках
 * @link /api/finances/pnl-report
 */
export async function getPnLReport(
	params?: GetPnLReportQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPnLReportQueryResponse>> {
	const res = await client<GetPnLReportQueryResponse>({
		method: 'get',
		url: '/api/finances/pnl-report',
		params,
		...options,
	});
	return res;
}
