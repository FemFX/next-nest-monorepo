import { z } from 'zod';
import { financialArticleEntitySchema } from '../financialArticleEntitySchema';
import { transactionTypeSchema } from '../transactionTypeSchema';

export const getFinancialArticlesQueryParamsSchema = z
	.object({ type: z.lazy(() => transactionTypeSchema).optional() })
	.optional();

export const getFinancialArticles200Schema = z.array(
	z.lazy(() => financialArticleEntitySchema),
);

export const getFinancialArticlesQueryResponseSchema = z.array(
	z.lazy(() => financialArticleEntitySchema),
);
