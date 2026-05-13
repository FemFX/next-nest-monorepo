import { z } from 'zod';
import { financialArticleEntitySchema } from '../financialArticleEntitySchema';
import { updateFinancialArticleDtoSchema } from '../updateFinancialArticleDtoSchema';

export const updateFinancialArticlePathParamsSchema = z.object({
	id: z.coerce
		.number()
		.describe(
			'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u0441\u0442\u0430\u0442\u044C\u0438',
		),
});

export const updateFinancialArticle200Schema = z.lazy(
	() => financialArticleEntitySchema,
);

export const updateFinancialArticleMutationRequestSchema = z.lazy(
	() => updateFinancialArticleDtoSchema,
);

export const updateFinancialArticleMutationResponseSchema = z.lazy(
	() => financialArticleEntitySchema,
);
