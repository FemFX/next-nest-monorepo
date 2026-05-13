import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateContactSocialNetworkMutationRequest,
	CreateContactSocialNetworkMutationResponse,
	CreateContactSocialNetworkPathParams,
} from '../../../types/contactSocialNetworks/CreateContactSocialNetwork';

/**
 * @summary Создать
 * @link /api/contacts/:id/social-networks
 */
export async function createContactSocialNetwork(
	id: CreateContactSocialNetworkPathParams['id'],
	data: CreateContactSocialNetworkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateContactSocialNetworkMutationResponse>> {
	const res = await client<
		CreateContactSocialNetworkMutationResponse,
		CreateContactSocialNetworkMutationRequest
	>({
		method: 'post',
		url: `/api/contacts/${id}/social-networks`,
		data,
		...options,
	});
	return res;
}
