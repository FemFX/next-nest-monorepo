import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateContactMutationRequest,
	CreateContactMutationResponse,
} from '../../../types/contacts/CreateContact';

/**
 * @summary Создать
 * @link /api/contacts
 */
export async function createContact(
	data: CreateContactMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateContactMutationResponse>> {
	const res = await client<
		CreateContactMutationResponse,
		CreateContactMutationRequest
	>({ method: 'post', url: '/api/contacts', data, ...options });
	return res;
}
