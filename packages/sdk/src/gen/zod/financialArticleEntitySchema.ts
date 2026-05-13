import { z } from 'zod';
import type { FinancialArticleEntity } from '../types/FinancialArticleEntity';
import { transactionCategorySchema } from './transactionCategorySchema';
import { transactionKindSchema } from './transactionKindSchema';
import { transactionTypeSchema } from './transactionTypeSchema';

/**
 * @description Финансовая статья
 */
export const financialArticleEntitySchema = z
	.object({
		id: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		createdAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
			),
		updatedAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
			),
		isArchived: z
			.boolean()
			.describe(
				'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
			),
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
		order: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0441\u043E\u0440\u0442\u0438\u0440\u043E\u0432\u043A\u0438',
			),
		parentId: z.coerce
			.number()
			.int()
			.min(1)
			.describe('Id \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044F')
			.nullable()
			.nullish(),
	})
	.describe(
		'\u0424\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F',
	) as z.ZodType<FinancialArticleEntity>;
