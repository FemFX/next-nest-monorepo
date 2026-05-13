import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreatePlanPaymentMutationRequest,
	CreatePlanPaymentMutationResponse,
} from '../../../types/planPayments/CreatePlanPayment';

/**
 * @description Создание нового планового платежа.
 * @summary Создать
 * @link /api/plan-payments
 */
export async function createPlanPayment(
	data: CreatePlanPaymentMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreatePlanPaymentMutationResponse>> {
	const res = await client<
		CreatePlanPaymentMutationResponse,
		CreatePlanPaymentMutationRequest
	>({ method: 'post', url: '/api/plan-payments', data, ...options });
	return res;
}
