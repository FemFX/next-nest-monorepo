import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	LinkOAuthAccountPathParams,
	LinkOAuthAccountQueryResponse,
} from '../../../types/oauthAccounts/LinkOAuthAccount';

/**
 * @summary Привязать аккаунт
 * @link /api/oauth/accounts/:provider
 */
export async function linkOAuthAccount(
	provider: LinkOAuthAccountPathParams['provider'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<LinkOAuthAccountQueryResponse>> {
	const res = await client<LinkOAuthAccountQueryResponse>({
		method: 'get',
		url: `/api/oauth/accounts/${provider}`,
		...options,
	});
	return res;
}
