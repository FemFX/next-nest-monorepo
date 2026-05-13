import type { FinancialArticleEntity } from '../FinancialArticleEntity';
import type { UpdateFinancialArticleDto } from '../UpdateFinancialArticleDto';

export type UpdateFinancialArticlePathParams = {
	/**
	 * @description Уникальный идентификатор финансовой статьи
	 * @type number
	 */
	id: number;
};
export type UpdateFinancialArticle200 = FinancialArticleEntity;
export type UpdateFinancialArticleMutationRequest = UpdateFinancialArticleDto;
export type UpdateFinancialArticleMutationResponse = FinancialArticleEntity;
export type UpdateFinancialArticleMutation = {
	Response: UpdateFinancialArticleMutationResponse;
	Request: UpdateFinancialArticleMutationRequest;
	PathParams: UpdateFinancialArticlePathParams;
};
