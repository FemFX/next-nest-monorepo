import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateCounterpartyContactMutationRequest,
	UpdateCounterpartyContactMutationResponse,
	UpdateCounterpartyContactPathParams,
} from '../../../types/counterpartyContacts/UpdateCounterpartyContact';

/**
 * @summary Обновить
 * @link /api/counterparties/:counterpartyId/contacts/:contactId
 */
export async function updateCounterpartyContact(
	contactId: UpdateCounterpartyContactPathParams['contactId'],
	counterpartyId: UpdateCounterpartyContactPathParams['counterpartyId'],
	data?: UpdateCounterpartyContactMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateCounterpartyContactMutationResponse>> {
	const res = await client<
		UpdateCounterpartyContactMutationResponse,
		UpdateCounterpartyContactMutationRequest
	>({
		method: 'patch',
		url: `/api/counterparties/${counterpartyId}/contacts/${contactId}`,
		data,
		...options,
	});
	return res;
}
