import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCounterpartyContactsPathParams,
	GetCounterpartyContactsQueryResponse,
} from '../../../types/counterpartyContacts/GetCounterpartyContacts';

/**
 * @summary Список
 * @link /api/counterparties/:counterpartyId/contacts
 */
export async function getCounterpartyContacts(
	counterpartyId: GetCounterpartyContactsPathParams['counterpartyId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCounterpartyContactsQueryResponse>> {
	const res = await client<GetCounterpartyContactsQueryResponse>({
		method: 'get',
		url: `/api/counterparties/${counterpartyId}/contacts`,
		...options,
	});
	return res;
}
