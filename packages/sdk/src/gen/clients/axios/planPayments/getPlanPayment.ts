import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPlanPaymentPathParams,
	GetPlanPaymentQueryResponse,
} from '../../../types/planPayments/GetPlanPayment';

/**
 * @description Поиск конкретной плановый платеж по идентификатору.
 * @summary Найти
 * @link /api/plan-payments/:id
 */
export async function getPlanPayment(
	id: GetPlanPaymentPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPlanPaymentQueryResponse>> {
	const res = await client<GetPlanPaymentQueryResponse>({
		method: 'get',
		url: `/api/plan-payments/${id}`,
		...options,
	});
	return res;
}
