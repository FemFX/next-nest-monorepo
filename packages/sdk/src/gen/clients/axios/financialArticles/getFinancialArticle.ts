import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFinancialArticlePathParams,
	GetFinancialArticleQueryResponse,
} from '../../../types/financialArticles/GetFinancialArticle';

/**
 * @description Поиск конкретной финансовой статьи по идентификатору.
 * @summary Найти
 * @link /api/financial-articles/:id
 */
export async function getFinancialArticle(
	id: GetFinancialArticlePathParams['id'],
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFinancialArticleQueryResponse>> {
	const res = await client<GetFinancialArticleQueryResponse>({
		method: 'get',
		url: `/api/financial-articles/${id}`,
		...options,
	});
	return res;
}
