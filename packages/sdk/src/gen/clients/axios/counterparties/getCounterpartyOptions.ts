import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCounterpartyOptionsQueryParams,
	GetCounterpartyOptionsQueryResponse,
} from '../../../types/counterparties/GetCounterpartyOptions';

/**
 * @summary Опции
 * @link /api/counterparties/options
 */
export async function getCounterpartyOptions(
	params?: GetCounterpartyOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCounterpartyOptionsQueryResponse>> {
	const res = await client<GetCounterpartyOptionsQueryResponse>({
		method: 'get',
		url: '/api/counterparties/options',
		params,
		...options,
	});
	return res;
}
