import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateCashFlowsMutationRequest,
	UpdateCashFlowsMutationResponse,
} from '../../../types/cashFlows/UpdateCashFlows';

/**
 * @description Обновление существующих записей о ДДС.
 * @summary Обновить несколько
 * @link /api/cash-flows/bulk
 */
export async function updateCashFlows(
	data: UpdateCashFlowsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateCashFlowsMutationResponse>> {
	const res = await client<
		UpdateCashFlowsMutationResponse,
		UpdateCashFlowsMutationRequest
	>({ method: 'patch', url: '/api/cash-flows/bulk', data, ...options });
	return res;
}
