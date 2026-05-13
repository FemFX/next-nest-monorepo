import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeletePaymentStageMutationResponse,
	DeletePaymentStagePathParams,
} from '../../../types/paymentStages/DeletePaymentStage';

/**
 * @description Удаление планового платежа.
 * @summary Удалить
 * @link /api/payment-stages/:id
 */
export async function deletePaymentStage(
	id: DeletePaymentStagePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeletePaymentStageMutationResponse>> {
	const res = await client<DeletePaymentStageMutationResponse>({
		method: 'delete',
		url: `/api/payment-stages/${id}`,
		...options,
	});
	return res;
}
