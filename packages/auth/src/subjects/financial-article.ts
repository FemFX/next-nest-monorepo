import { z } from 'zod';

import { financialArticleSchema } from '../models';

export const financialArticleSubject = z.tuple([
	z.union([
		z.literal('manage'),
		z.literal('create'),
		z.literal('read'),
		z.literal('update'),
		z.literal('delete'),
	]),
	z.union([z.literal('FinancialArticle'), financialArticleSchema]),
]);

export type FinancialArticleSubject = z.infer<typeof financialArticleSubject>;
