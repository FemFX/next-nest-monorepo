import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPaymentStagesQueryParams,
	GetPaymentStagesQueryResponse,
} from '../../../types/paymentStages/GetPaymentStages';

/**
 * @description Получение плановых платежей.
 * @summary Список
 * @link /api/payment-stages
 */
export async function getPaymentStages(
	params?: GetPaymentStagesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPaymentStagesQueryResponse>> {
	const res = await client<GetPaymentStagesQueryResponse>({
		method: 'get',
		url: '/api/payment-stages',
		params,
		...options,
	});
	return res;
}
