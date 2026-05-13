import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetPaymentStagePathParams,
	GetPaymentStageQueryResponse,
} from '../../../types/paymentStages/GetPaymentStage';

/**
 * @description Поиск конкретной плановый платеж по идентификатору.
 * @summary Найти
 * @link /api/payment-stages/:id
 */
export async function getPaymentStage(
	id: GetPaymentStagePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetPaymentStageQueryResponse>> {
	const res = await client<GetPaymentStageQueryResponse>({
		method: 'get',
		url: `/api/payment-stages/${id}`,
		...options,
	});
	return res;
}
