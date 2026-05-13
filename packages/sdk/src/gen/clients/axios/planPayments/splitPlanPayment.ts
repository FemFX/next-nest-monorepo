import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	SplitPlanPaymentMutationRequest,
	SplitPlanPaymentMutationResponse,
	SplitPlanPaymentPathParams,
} from '../../../types/planPayments/SplitPlanPayment';

/**
 * @description Разбить плановый платеж на несколько по идентификатору.
 * @summary Разбить
 * @link /api/plan-payments/:id/split
 */
export async function splitPlanPayment(
	id: SplitPlanPaymentPathParams['id'],
	data?: SplitPlanPaymentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<SplitPlanPaymentMutationResponse>> {
	const res = await client<
		SplitPlanPaymentMutationResponse,
		SplitPlanPaymentMutationRequest
	>({
		method: 'post',
		url: `/api/plan-payments/${id}/split`,
		data,
		...options,
	});
	return res;
}
