import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCounterpartyPathParams,
	GetCounterpartyQueryResponse,
} from '../../../types/counterparties/GetCounterparty';

/**
 * @summary Найти
 * @link /api/counterparties/:id
 */
export async function getCounterparty(
	id: GetCounterpartyPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCounterpartyQueryResponse>> {
	const res = await client<GetCounterpartyQueryResponse>({
		method: 'get',
		url: `/api/counterparties/${id}`,
		...options,
	});
	return res;
}
