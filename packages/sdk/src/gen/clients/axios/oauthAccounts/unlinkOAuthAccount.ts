import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UnlinkOAuthAccountMutationResponse,
	UnlinkOAuthAccountPathParams,
} from '../../../types/oauthAccounts/UnlinkOAuthAccount';

/**
 * @summary Отвязать аккаунт
 * @link /api/oauth/accounts/:providerId/:providerUserId
 */
export async function unlinkOAuthAccount(
	providerUserId: UnlinkOAuthAccountPathParams['providerUserId'],
	providerId: UnlinkOAuthAccountPathParams['providerId'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UnlinkOAuthAccountMutationResponse>> {
	const res = await client<UnlinkOAuthAccountMutationResponse>({
		method: 'delete',
		url: `/api/oauth/accounts/${providerId}/${providerUserId}`,
		...options,
	});
	return res;
}
