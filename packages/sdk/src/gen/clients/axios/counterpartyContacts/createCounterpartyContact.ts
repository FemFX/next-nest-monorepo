import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateCounterpartyContactMutationRequest,
	CreateCounterpartyContactMutationResponse,
	CreateCounterpartyContactPathParams,
} from '../../../types/counterpartyContacts/CreateCounterpartyContact';

/**
 * @summary Создать
 * @link /api/counterparties/:counterpartyId/contacts
 */
export async function createCounterpartyContact(
	counterpartyId: CreateCounterpartyContactPathParams['counterpartyId'],
	data: CreateCounterpartyContactMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateCounterpartyContactMutationResponse>> {
	const res = await client<
		CreateCounterpartyContactMutationResponse,
		CreateCounterpartyContactMutationRequest
	>({
		method: 'post',
		url: `/api/counterparties/${counterpartyId}/contacts`,
		data,
		...options,
	});
	return res;
}
