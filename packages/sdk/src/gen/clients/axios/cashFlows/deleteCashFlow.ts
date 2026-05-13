import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteCashFlowMutationResponse,
	DeleteCashFlowPathParams,
} from '../../../types/cashFlows/DeleteCashFlow';

/**
 * @description Удаление записи о ДДС.
 * @summary Удалить
 * @link /api/cash-flows/:id
 */
export async function deleteCashFlow(
	id: DeleteCashFlowPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteCashFlowMutationResponse>> {
	const res = await client<DeleteCashFlowMutationResponse>({
		method: 'delete',
		url: `/api/cash-flows/${id}`,
		...options,
	});
	return res;
}
