import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCashFlowsQueryParams,
	GetCashFlowsQueryResponse,
} from '../../../types/cashFlows/GetCashFlows';

/**
 * @description Получение списка записей о ДДС.
 * @summary Список
 * @link /api/cash-flows
 */
export async function getCashFlows(
	params?: GetCashFlowsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCashFlowsQueryResponse>> {
	const res = await client<GetCashFlowsQueryResponse>({
		method: 'get',
		url: '/api/cash-flows',
		params,
		...options,
	});
	return res;
}
