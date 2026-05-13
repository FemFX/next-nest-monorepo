import { z } from 'zod';
import { createFinancialArticleDtoSchema } from '../createFinancialArticleDtoSchema';
import { financialArticleEntitySchema } from '../financialArticleEntitySchema';

export const createFinancialArticle201Schema = z.lazy(
	() => financialArticleEntitySchema,
);

export const createFinancialArticleMutationRequestSchema = z.lazy(
	() => createFinancialArticleDtoSchema,
);

export const createFinancialArticleMutationResponseSchema = z.lazy(
	() => financialArticleEntitySchema,
);
