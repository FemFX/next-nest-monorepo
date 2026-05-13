import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPaymentStagesOptionsQueryParams,
	GetPaymentStagesOptionsQueryResponse,
} from '../../../types/paymentStages/GetPaymentStagesOptions';

/**
 * @description Получение плановых платежей в формате ключ-значение (value-content).
 * @summary Список опции
 * @link /api/payment-stages/options
 */
export async function getPaymentStagesOptions(
	params?: GetPaymentStagesOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPaymentStagesOptionsQueryResponse>> {
	const res = await client<GetPaymentStagesOptionsQueryResponse>({
		method: 'get',
		url: '/api/payment-stages/options',
		params,
		...options,
	});
	return res;
}
