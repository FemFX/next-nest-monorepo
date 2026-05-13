import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCounterpartiesQueryParams,
	GetCounterpartiesQueryResponse,
} from '../../../types/counterparties/GetCounterparties';

/**
 * @summary Список
 * @link /api/counterparties
 */
export async function getCounterparties(
	params?: GetCounterpartiesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCounterpartiesQueryResponse>> {
	const res = await client<GetCounterpartiesQueryResponse>({
		method: 'get',
		url: '/api/counterparties',
		params,
		...options,
	});
	return res;
}
