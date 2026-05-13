import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetCounterpartyContactPathParams,
	GetCounterpartyContactQueryResponse,
} from '../../../types/counterpartyContacts/GetCounterpartyContact';

/**
 * @summary Найти
 * @link /api/counterparties/:counterpartyId/contacts/:contactId
 */
export async function getCounterpartyContact(
	contactId: GetCounterpartyContactPathParams['contactId'],
	counterpartyId: GetCounterpartyContactPathParams['counterpartyId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetCounterpartyContactQueryResponse>> {
	const res = await client<GetCounterpartyContactQueryResponse>({
		method: 'get',
		url: `/api/counterparties/${counterpartyId}/contacts/${contactId}`,
		...options,
	});
	return res;
}
