import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetContactSocialNetworkPathParams,
	GetContactSocialNetworkQueryResponse,
} from '../../../types/contactSocialNetworks/GetContactSocialNetwork';

/**
 * @summary Найти
 * @link /api/contact-social-networks/:id
 */
export async function getContactSocialNetwork(
	id: GetContactSocialNetworkPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetContactSocialNetworkQueryResponse>> {
	const res = await client<GetContactSocialNetworkQueryResponse>({
		method: 'get',
		url: `/api/contact-social-networks/${id}`,
		...options,
	});
	return res;
}
