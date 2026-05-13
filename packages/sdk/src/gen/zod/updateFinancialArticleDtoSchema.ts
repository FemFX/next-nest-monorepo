import { z } from 'zod';
import type { UpdateFinancialArticleDto } from '../types/UpdateFinancialArticleDto';
import { transactionCategorySchema } from './transactionCategorySchema';
import { transactionKindSchema } from './transactionKindSchema';
import { transactionTypeSchema } from './transactionTypeSchema';

/**
 * @description Схема для обновления финансовой статьи
 */
export const updateFinancialArticleDtoSchema = z
	.object({
		type: z.lazy(() => transactionTypeSchema).optional(),
		kind: z.lazy(() => transactionKindSchema).optional(),
		category: z.lazy(() => transactionCategorySchema).optional(),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
			.optional(),
		description: z.coerce
			.string()
			.max(5000)
			.describe('\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435')
			.nullable()
			.nullish(),
		isArchived: z
			.boolean()
			.describe(
				'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
			)
			.optional(),
	})
	.describe(
		'\u0421\u0445\u0435\u043C\u0430 \u0434\u043B\u044F \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u0441\u0442\u0430\u0442\u044C\u0438',
	) as z.ZodType<UpdateFinancialArticleDto>;
