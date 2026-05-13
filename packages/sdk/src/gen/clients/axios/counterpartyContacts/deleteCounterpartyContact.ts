import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteCounterpartyContactMutationResponse,
	DeleteCounterpartyContactPathParams,
} from '../../../types/counterpartyContacts/DeleteCounterpartyContact';

/**
 * @summary Удалить
 * @link /api/counterparties/:counterpartyId/contacts/:contactId
 */
export async function deleteCounterpartyContact(
	contactId: DeleteCounterpartyContactPathParams['contactId'],
	counterpartyId: DeleteCounterpartyContactPathParams['counterpartyId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteCounterpartyContactMutationResponse>> {
	const res = await client<DeleteCounterpartyContactMutationResponse>({
		method: 'delete',
		url: `/api/counterparties/${counterpartyId}/contacts/${contactId}`,
		...options,
	});
	return res;
}
