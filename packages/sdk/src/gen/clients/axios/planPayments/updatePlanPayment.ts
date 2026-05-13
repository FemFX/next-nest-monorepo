import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdatePlanPaymentMutationRequest,
	UpdatePlanPaymentMutationResponse,
	UpdatePlanPaymentPathParams,
} from '../../../types/planPayments/UpdatePlanPayment';

/**
 * @description Обновление существующего планового платежа.
 * @summary Обновить
 * @link /api/plan-payments/:id
 */
export async function updatePlanPayment(
	id: UpdatePlanPaymentPathParams['id'],
	data?: UpdatePlanPaymentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdatePlanPaymentMutationResponse>> {
	const res = await client<
		UpdatePlanPaymentMutationResponse,
		UpdatePlanPaymentMutationRequest
	>({ method: 'patch', url: `/api/plan-payments/${id}`, data, ...options });
	return res;
}
