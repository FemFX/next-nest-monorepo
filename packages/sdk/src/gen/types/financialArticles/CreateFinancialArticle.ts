import type { CreateFinancialArticleDto } from '../CreateFinancialArticleDto';
import type { FinancialArticleEntity } from '../FinancialArticleEntity';

export type CreateFinancialArticle201 = FinancialArticleEntity;
export type CreateFinancialArticleMutationRequest = CreateFinancialArticleDto;
export type CreateFinancialArticleMutationResponse = FinancialArticleEntity;
export type CreateFinancialArticleMutation = {
	Response: CreateFinancialArticleMutationResponse;
	Request: CreateFinancialArticleMutationRequest;
};
