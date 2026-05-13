import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCashFlowPathParams,
	GetCashFlowQueryResponse,
} from '../../../types/cashFlows/GetCashFlow';

/**
 * @description Поиск конкретной записи о ДДС по идентификатору.
 * @summary Найти
 * @link /api/cash-flows/:id
 */
export async function getCashFlow(
	id: GetCashFlowPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCashFlowQueryResponse>> {
	const res = await client<GetCashFlowQueryResponse>({
		method: 'get',
		url: `/api/cash-flows/${id}`,
		...options,
	});
	return res;
}
