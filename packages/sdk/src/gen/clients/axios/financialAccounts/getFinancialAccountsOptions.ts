import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFinancialAccountsOptionsQueryParams,
	GetFinancialAccountsOptionsQueryResponse,
} from '../../../types/financialAccounts/GetFinancialAccountsOptions';

/**
 * @summary Опции
 * @link /api/financial-accounts/options
 */
export async function getFinancialAccountsOptions(
	params?: GetFinancialAccountsOptionsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFinancialAccountsOptionsQueryResponse>> {
	const res = await client<GetFinancialAccountsOptionsQueryResponse>({
		method: 'get',
		url: '/api/financial-accounts/options',
		params,
		...options,
	});
	return res;
}
