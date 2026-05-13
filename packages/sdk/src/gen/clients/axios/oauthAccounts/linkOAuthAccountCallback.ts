import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	LinkOAuthAccountCallbackPathParams,
	LinkOAuthAccountCallbackQueryParams,
	LinkOAuthAccountCallbackQueryResponse,
} from '../../../types/oauthAccounts/LinkOAuthAccountCallback';

/**
 * @summary Привязать аккаунт (callback)
 * @link /api/oauth/accounts/:provider/callback
 */
export async function linkOAuthAccountCallback(
	provider: LinkOAuthAccountCallbackPathParams['provider'],
	params?: LinkOAuthAccountCallbackQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<LinkOAuthAccountCallbackQueryResponse>> {
	const res = await client<LinkOAuthAccountCallbackQueryResponse>({
		method: 'get',
		url: `/api/oauth/accounts/${provider}/callback`,
		params,
		...options,
	});
	return res;
}
