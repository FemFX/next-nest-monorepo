import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateFinancialAccountMutationRequest,
	UpdateFinancialAccountMutationResponse,
	UpdateFinancialAccountPathParams,
} from '../../../types/financialAccounts/UpdateFinancialAccount';

/**
 * @summary Обновить
 * @link /api/financial-accounts/:id
 */
export async function updateFinancialAccount(
	id: UpdateFinancialAccountPathParams['id'],
	data?: UpdateFinancialAccountMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateFinancialAccountMutationResponse>> {
	const res = await client<
		UpdateFinancialAccountMutationResponse,
		UpdateFinancialAccountMutationRequest
	>({
		method: 'patch',
		url: `/api/financial-accounts/${id}`,
		data,
		...options,
	});
	return res;
}
