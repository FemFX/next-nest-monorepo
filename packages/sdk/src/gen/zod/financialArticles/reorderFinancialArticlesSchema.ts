import { z } from 'zod';

export const reorderFinancialArticles200Schema = z.unknown();

export const reorderFinancialArticlesMutationRequestSchema = z.array(
	z.coerce.string(),
);

export const reorderFinancialArticlesMutationResponseSchema = z.unknown();
