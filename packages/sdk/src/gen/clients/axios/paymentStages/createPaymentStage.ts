import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreatePaymentStageMutationRequest,
	CreatePaymentStageMutationResponse,
} from '../../../types/paymentStages/CreatePaymentStage';

/**
 * @description Создание нового планового платежа.
 * @summary Создать
 * @link /api/payment-stages
 */
export async function createPaymentStage(
	data: CreatePaymentStageMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreatePaymentStageMutationResponse>> {
	const res = await client<
		CreatePaymentStageMutationResponse,
		CreatePaymentStageMutationRequest
	>({ method: 'post', url: '/api/payment-stages', data, ...options });
	return res;
}
