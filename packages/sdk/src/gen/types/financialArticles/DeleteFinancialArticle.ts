import type { FinancialArticleEntity } from '../FinancialArticleEntity';

export type DeleteFinancialArticlePathParams = {
	/**
	 * @description Уникальный идентификатор финансовой статьи
	 * @type number
	 */
	id: number;
};
export type DeleteFinancialArticle200 = FinancialArticleEntity;
export type DeleteFinancialArticleMutationResponse = FinancialArticleEntity;
export type DeleteFinancialArticleMutation = {
	Response: DeleteFinancialArticleMutationResponse;
	PathParams: DeleteFinancialArticlePathParams;
};
