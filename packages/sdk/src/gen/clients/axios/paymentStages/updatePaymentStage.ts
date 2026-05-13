import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdatePaymentStageMutationRequest,
	UpdatePaymentStageMutationResponse,
	UpdatePaymentStagePathParams,
} from '../../../types/paymentStages/UpdatePaymentStage';

/**
 * @description Разбить плановый платеж на несколько по идентификатору.
 * @summary Разбить
 * @link /api/payment-stages/:id
 */
export async function updatePaymentStage(
	id: UpdatePaymentStagePathParams['id'],
	data?: UpdatePaymentStageMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdatePaymentStageMutationResponse>> {
	const res = await client<
		UpdatePaymentStageMutationResponse,
		UpdatePaymentStageMutationRequest
	>({ method: 'patch', url: `/api/payment-stages/${id}`, data, ...options });
	return res;
}
