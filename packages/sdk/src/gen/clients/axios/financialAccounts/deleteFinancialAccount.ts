import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteFinancialAccountMutationResponse,
	DeleteFinancialAccountPathParams,
} from '../../../types/financialAccounts/DeleteFinancialAccount';

/**
 * @summary Удалить
 * @link /api/financial-accounts/:id
 */
export async function deleteFinancialAccount(
	id: DeleteFinancialAccountPathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteFinancialAccountMutationResponse>> {
	const res = await client<DeleteFinancialAccountMutationResponse>({
		method: 'delete',
		url: `/api/financial-accounts/${id}`,
		...options,
	});
	return res;
}
