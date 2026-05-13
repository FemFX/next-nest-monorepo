import client from '../../../../client';
import type { ResponseConfig } from '../../../../client';
import type {
	GetFinancialArticlesQueryParams,
	GetFinancialArticlesQueryResponse,
} from '../../../types/financialArticles/GetFinancialArticles';

/**
 * @description Получение финансовых статей.
 * @summary Список
 * @link /api/financial-articles
 */
export async function getFinancialArticles(
	params?: GetFinancialArticlesQueryParams,
	options: Partial<Parameters<typeof client>[0]> = {},
): Promise<ResponseConfig<GetFinancialArticlesQueryResponse>> {
	const res = await client<GetFinancialArticlesQueryResponse>({
		method: 'get',
		url: '/api/financial-articles',
		params,
		...options,
	});
	return res;
}
