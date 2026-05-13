import type { FinancialArticleEntity } from '../FinancialArticleEntity';
import type { TransactionType } from '../TransactionType';

export type GetFinancialArticlesQueryParams = {
	/**
	 * @type string | undefined
	 */
	type?: TransactionType;
};
export type GetFinancialArticles200 = FinancialArticleEntity[];
export type GetFinancialArticlesQueryResponse = FinancialArticleEntity[];
export type GetFinancialArticlesQuery = {
	Response: GetFinancialArticlesQueryResponse;
	QueryParams: GetFinancialArticlesQueryParams;
};
