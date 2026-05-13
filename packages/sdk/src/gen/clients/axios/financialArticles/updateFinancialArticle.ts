import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	UpdateFinancialArticleMutationRequest,
	UpdateFinancialArticleMutationResponse,
	UpdateFinancialArticlePathParams,
} from '../../../types/financialArticles/UpdateFinancialArticle';

/**
 * @description Обновление существующей финансовой статьи.
 * @summary Обновить
 * @link /api/financial-articles/:id
 */
export async function updateFinancialArticle(
	id: UpdateFinancialArticlePathParams['id'],
	data?: UpdateFinancialArticleMutationRequest,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<UpdateFinancialArticleMutationResponse>> {
	const res = await client<
		UpdateFinancialArticleMutationResponse,
		UpdateFinancialArticleMutationRequest
	>({
		method: 'patch',
		url: `/api/financial-articles/${id}`,
		data,
		...options,
	});
	return res;
}
