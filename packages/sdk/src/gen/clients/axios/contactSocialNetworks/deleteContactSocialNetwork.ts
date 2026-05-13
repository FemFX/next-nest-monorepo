import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteContactSocialNetworkMutationResponse,
	DeleteContactSocialNetworkPathParams,
} from '../../../types/contactSocialNetworks/DeleteContactSocialNetwork';

/**
 * @summary Удалить
 * @link /api/contact-social-networks/:id
 */
export async function deleteContactSocialNetwork(
	id: DeleteContactSocialNetworkPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteContactSocialNetworkMutationResponse>> {
	const res = await client<DeleteContactSocialNetworkMutationResponse>({
		method: 'delete',
		url: `/api/contact-social-networks/${id}`,
		...options,
	});
	return res;
}
