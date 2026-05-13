import { z } from 'zod';

export const financialArticleSchema = z.object({
	__typename: z.literal('FinancialArticle').default('FinancialArticle'),
	id: z.number().int().positive(),
});

export type FinancialArticle = z.infer<typeof financialArticleSchema>;
