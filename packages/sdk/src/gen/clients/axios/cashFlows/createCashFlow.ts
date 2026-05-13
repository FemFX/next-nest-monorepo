import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateCashFlowMutationRequest,
	CreateCashFlowMutationResponse,
} from '../../../types/cashFlows/CreateCashFlow';

/**
 * @description Создание нового записи о ДДС.
 * @summary Создать
 * @link /api/cash-flows
 */
export async function createCashFlow(
	data: CreateCashFlowMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateCashFlowMutationResponse>> {
	const res = await client<
		CreateCashFlowMutationResponse,
		CreateCashFlowMutationRequest
	>({ method: 'post', url: '/api/cash-flows', data, ...options });
	return res;
}
