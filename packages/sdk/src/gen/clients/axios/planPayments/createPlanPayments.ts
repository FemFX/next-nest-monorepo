import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreatePlanPaymentsMutationRequest,
	CreatePlanPaymentsMutationResponse,
} from '../../../types/planPayments/CreatePlanPayments';

/**
 * @description Создание нескольких плановых платежей.
 * @summary Создать несколько
 * @link /api/plan-payments/bulk
 */
export async function createPlanPayments(
	data?: CreatePlanPaymentsMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreatePlanPaymentsMutationResponse>> {
	const res = await client<
		CreatePlanPaymentsMutationResponse,
		CreatePlanPaymentsMutationRequest
	>({ method: 'post', url: '/api/plan-payments/bulk', data, ...options });
	return res;
}
