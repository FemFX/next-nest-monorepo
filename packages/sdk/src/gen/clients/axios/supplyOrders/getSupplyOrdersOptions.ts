import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetSupplyOrdersOptionsQueryParams,
	GetSupplyOrdersOptionsQueryResponse,
} from '../../../types/supplyOrders/GetSupplyOrdersOptions';

/**
 * @summary Опции
 * @link /api/supply-orders/options
 */
export async function getSupplyOrdersOptions(
	params?: GetSupplyOrdersOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetSupplyOrdersOptionsQueryResponse>> {
	const res = await client<GetSupplyOrdersOptionsQueryResponse>({
		method: 'get',
		url: '/api/supply-orders/options',
		params,
		...options,
	});
	return res;
}
