import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetContactSocialNetworksPathParams,
	GetContactSocialNetworksQueryResponse,
} from '../../../types/contactSocialNetworks/GetContactSocialNetworks';

/**
 * @summary Список
 * @link /api/contacts/:id/social-networks
 */
export async function getContactSocialNetworks(
	id: GetContactSocialNetworksPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetContactSocialNetworksQueryResponse>> {
	const res = await client<GetContactSocialNetworksQueryResponse>({
		method: 'get',
		url: `/api/contacts/${id}/social-networks`,
		...options,
	});
	return res;
}
