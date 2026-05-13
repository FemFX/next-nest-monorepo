import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFinancialAccountsQueryParams,
	GetFinancialAccountsQueryResponse,
} from '../../../types/financialAccounts/GetFinancialAccounts';

/**
 * @summary Список
 * @link /api/financial-accounts
 */
export async function getFinancialAccounts(
	params?: GetFinancialAccountsQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFinancialAccountsQueryResponse>> {
	const res = await client<GetFinancialAccountsQueryResponse>({
		method: 'get',
		url: '/api/financial-accounts',
		params,
		...options,
	});
	return res;
}
