import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCashFlowReportQueryParams,
	GetCashFlowReportQueryResponse,
} from '../../../types/finances/GetCashFlowReport';

/**
 * @summary Отчет о ДДС
 * @link /api/finances/cash-flows
 */
export async function getCashFlowReport(
	params?: GetCashFlowReportQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCashFlowReportQueryResponse>> {
	const res = await client<GetCashFlowReportQueryResponse>({
		method: 'get',
		url: '/api/finances/cash-flows',
		params,
		...options,
	});
	return res;
}
