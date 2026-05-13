import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateContactMutationRequest,
	UpdateContactMutationResponse,
	UpdateContactPathParams,
} from '../../../types/contacts/UpdateContact';

/**
 * @summary Обновить
 * @link /api/contacts/:id
 */
export async function updateContact(
	id: UpdateContactPathParams['id'],
	data?: UpdateContactMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateContactMutationResponse>> {
	const res = await client<
		UpdateContactMutationResponse,
		UpdateContactMutationRequest
	>({ method: 'patch', url: `/api/contacts/${id}`, data, ...options });
	return res;
}
