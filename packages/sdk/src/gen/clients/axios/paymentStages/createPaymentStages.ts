import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreatePaymentStagesMutationRequest,
	CreatePaymentStagesMutationResponse,
} from '../../../types/paymentStages/CreatePaymentStages';

/**
 * @description Создание нескольких плановых платежей.
 * @summary Создать несколько
 * @link /api/payment-stages/bulk
 */
export async function createPaymentStages(
	data?: CreatePaymentStagesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreatePaymentStagesMutationResponse>> {
	const res = await client<
		CreatePaymentStagesMutationResponse,
		CreatePaymentStagesMutationRequest
	>({ method: 'post', url: '/api/payment-stages/bulk', data, ...options });
	return res;
}
