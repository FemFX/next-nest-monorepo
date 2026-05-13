import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFinancialAccountPathParams,
	GetFinancialAccountQueryResponse,
} from '../../../types/financialAccounts/GetFinancialAccount';

/**
 * @summary Найти
 * @link /api/financial-accounts/:id
 */
export async function getFinancialAccount(
	id: GetFinancialAccountPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFinancialAccountQueryResponse>> {
	const res = await client<GetFinancialAccountQueryResponse>({
		method: 'get',
		url: `/api/financial-accounts/${id}`,
		...options,
	});
	return res;
}
