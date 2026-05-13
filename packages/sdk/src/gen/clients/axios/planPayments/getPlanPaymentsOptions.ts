import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPlanPaymentsOptionsQueryParams,
	GetPlanPaymentsOptionsQueryResponse,
} from '../../../types/planPayments/GetPlanPaymentsOptions';

/**
 * @description Получение плановых платежей в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/plan-payments/options
 */
export async function getPlanPaymentsOptions(
	params?: GetPlanPaymentsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPlanPaymentsOptionsQueryResponse>> {
	const res = await client<GetPlanPaymentsOptionsQueryResponse>({
		method: 'get',
		url: '/api/plan-payments/options',
		params,
		...options,
	});
	return res;
}
