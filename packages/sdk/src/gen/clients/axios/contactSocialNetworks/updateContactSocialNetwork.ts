import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateContactSocialNetworkMutationRequest,
	UpdateContactSocialNetworkMutationResponse,
	UpdateContactSocialNetworkPathParams,
} from '../../../types/contactSocialNetworks/UpdateContactSocialNetwork';

/**
 * @summary Обновить
 * @link /api/contact-social-networks/:id
 */
export async function updateContactSocialNetwork(
	id: UpdateContactSocialNetworkPathParams['id'],
	data?: UpdateContactSocialNetworkMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateContactSocialNetworkMutationResponse>> {
	const res = await client<
		UpdateContactSocialNetworkMutationResponse,
		UpdateContactSocialNetworkMutationRequest
	>({
		method: 'patch',
		url: `/api/contact-social-networks/${id}`,
		data,
		...options,
	});
	return res;
}
