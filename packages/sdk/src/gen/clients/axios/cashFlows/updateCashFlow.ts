import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateCashFlowMutationRequest,
	UpdateCashFlowMutationResponse,
	UpdateCashFlowPathParams,
} from '../../../types/cashFlows/UpdateCashFlow';

/**
 * @description Обновление существующей записи о ДДС.
 * @summary Обновить
 * @link /api/cash-flows/:id
 */
export async function updateCashFlow(
	id: UpdateCashFlowPathParams['id'],
	data?: UpdateCashFlowMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateCashFlowMutationResponse>> {
	const res = await client<
		UpdateCashFlowMutationResponse,
		UpdateCashFlowMutationRequest
	>({ method: 'patch', url: `/api/cash-flows/${id}`, data, ...options });
	return res;
}
