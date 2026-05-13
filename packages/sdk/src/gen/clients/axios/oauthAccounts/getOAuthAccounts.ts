import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type { GetOAuthAccountsQueryResponse } from '../../../types/oauthAccounts/GetOAuthAccounts';

/**
 * @summary Список
 * @link /api/oauth/accounts
 */
export async function getOAuthAccounts(
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetOAuthAccountsQueryResponse>> {
	const res = await client<GetOAuthAccountsQueryResponse>({
		method: 'get',
		url: '/api/oauth/accounts',
		...options,
	});
	return res;
}
