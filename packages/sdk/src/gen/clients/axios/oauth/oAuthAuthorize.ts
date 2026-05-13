import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	OAuthAuthorizePathParams,
	OAuthAuthorizeQueryResponse,
} from '../../../types/oauth/OAuthAuthorize';

/**
 * @summary Начать аутентификацию
 * @link /api/oauth/:provider/authorize
 */
export async function oAuthAuthorize(
	provider: OAuthAuthorizePathParams['provider'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<OAuthAuthorizeQueryResponse>> {
	const res = await client<OAuthAuthorizeQueryResponse>({
		method: 'get',
		url: `/api/oauth/${provider}/authorize`,
		...options,
	});
	return res;
}
