import { z } from 'zod';
import type { CreateFinancialArticleDto } from '../types/CreateFinancialArticleDto';
import { transactionCategorySchema } from './transactionCategorySchema';
import { transactionKindSchema } from './transactionKindSchema';
import { transactionTypeSchema } from './transactionTypeSchema';

/**
 * @description Схема для создания финансовой статьи
 */
export const createFinancialArticleDtoSchema = z
	.object({
		type: z.lazy(() => transactionTypeSchema),
		kind: z.lazy(() => transactionKindSchema),
		category: z.lazy(() => transactionCategorySchema),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		description: z.coerce
			.string()
			.max(5000)
			.describe('\u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435')
			.nullable()
			.nullish(),
	})
	.describe(
		'\u0421\u0445\u0435\u043C\u0430 \u0434\u043B\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0439 \u0441\u0442\u0430\u0442\u044C\u0438',
	) as z.ZodType<CreateFinancialArticleDto>;
