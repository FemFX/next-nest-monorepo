import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	DeleteFinancialArticleMutationResponse,
	DeleteFinancialArticlePathParams,
} from '../../../types/financialArticles/DeleteFinancialArticle';

/**
 * @description Удаление финансовой статьи.
 * @summary Удалить
 * @link /api/financial-articles/:id
 */
export async function deleteFinancialArticle(
	id: DeleteFinancialArticlePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<DeleteFinancialArticleMutationResponse>> {
	const res = await client<DeleteFinancialArticleMutationResponse>({
		method: 'delete',
		url: `/api/financial-articles/${id}`,
		...options,
	});
	return res;
}
