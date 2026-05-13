import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPlanPaymentsQueryParams,
	GetPlanPaymentsQueryResponse,
} from '../../../types/planPayments/GetPlanPayments';

/**
 * @description Получение плановых платежей.
 * @summary Список
 * @link /api/plan-payments
 */
export async function getPlanPayments(
	params?: GetPlanPaymentsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPlanPaymentsQueryResponse>> {
	const res = await client<GetPlanPaymentsQueryResponse>({
		method: 'get',
		url: '/api/plan-payments',
		params,
		...options,
	});
	return res;
}
