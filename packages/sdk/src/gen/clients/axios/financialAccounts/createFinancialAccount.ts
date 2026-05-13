import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	CreateFinancialAccountMutationRequest,
	CreateFinancialAccountMutationResponse,
} from '../../../types/financialAccounts/CreateFinancialAccount';

/**
 * @summary Создать
 * @link /api/financial-accounts
 */
export async function createFinancialAccount(
	data: CreateFinancialAccountMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<CreateFinancialAccountMutationResponse>> {
	const res = await client<
		CreateFinancialAccountMutationResponse,
		CreateFinancialAccountMutationRequest
	>({ method: 'post', url: '/api/financial-accounts', data, ...options });
	return res;
}
