import type { FinancialArticleEntity } from '../FinancialArticleEntity';

export type GetFinancialArticlePathParams = {
	/**
	 * @description Уникальный идентификатор финансовой статьи
	 * @type number
	 */
	id: number;
};
export type GetFinancialArticle200 = FinancialArticleEntity;
export type GetFinancialArticleQueryResponse = FinancialArticleEntity;
export type GetFinancialArticleQuery = {
	Response: GetFinancialArticleQueryResponse;
	PathParams: GetFinancialArticlePathParams;
};
