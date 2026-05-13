import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeletePlanPaymentMutationResponse,
	DeletePlanPaymentPathParams,
} from '../../../types/planPayments/DeletePlanPayment';

/**
 * @description Удаление планового платежа.
 * @summary Удалить
 * @link /api/plan-payments/:id
 */
export async function deletePlanPayment(
	id: DeletePlanPaymentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeletePlanPaymentMutationResponse>> {
	const res = await client<DeletePlanPaymentMutationResponse>({
		method: 'delete',
		url: `/api/plan-payments/${id}`,
		...options,
	});
	return res;
}
