import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	ReorderFinancialArticlesMutationRequest,
	ReorderFinancialArticlesMutationResponse,
} from '../../../types/financialArticles/ReorderFinancialArticles';

/**
 * @description Сортировка финансовых статей.
 * @summary Сортировать
 * @link /api/financial-articles/reorder/bulk
 */
export async function reorderFinancialArticles(
	data?: ReorderFinancialArticlesMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<ReorderFinancialArticlesMutationResponse>> {
	const res = await client<
		ReorderFinancialArticlesMutationResponse,
		ReorderFinancialArticlesMutationRequest
	>({
		method: 'patch',
		url: '/api/financial-articles/reorder/bulk',
		data,
		...options,
	});
	return res;
}
