import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	OAuthCallbackPathParams,
	OAuthCallbackQueryParams,
	OAuthCallbackQueryResponse,
} from '../../../types/oauth/OAuthCallback';

/**
 * @summary Обработать callback
 * @link /api/oauth/:provider/callback
 */
export async function oAuthCallback(
	provider: OAuthCallbackPathParams['provider'],
	params?: OAuthCallbackQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<OAuthCallbackQueryResponse>> {
	const res = await client<OAuthCallbackQueryResponse>({
		method: 'get',
		url: `/api/oauth/${provider}/callback`,
		params,
		...options,
	});
	return res;
}
