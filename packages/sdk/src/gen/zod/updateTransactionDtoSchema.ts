import { z } from 'zod';
import type { UpdateTransactionDto } from '../types/UpdateTransactionDto';
import { transactionTypeSchema } from './transactionTypeSchema';

/**
 * @description Финансовая операция
 */
export const updateTransactionDtoSchema = z
	.object({
		type: z.lazy(() => transactionTypeSchema).optional(),
		date: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
			)
			.optional(),
		comment: z.coerce
			.string()
			.max(255)
			.describe(
				'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439 \u043A \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
			)
			.nullable()
			.nullish(),
		amount: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041E\u0431\u0449\u0430\u044F \u0441\u0443\u043C\u043C\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
			)
			.optional(),
		fromAccountId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0447\u0435\u0442\u0430-\u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u0435\u043B\u044F (\u0434\u043B\u044F \u0440\u0430\u0441\u0445\u043E\u0434\u0430 \u0438 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432)',
			)
			.nullable()
			.nullish(),
		toAccountId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0447\u0435\u0442\u0430-\u043F\u043E\u043B\u0443\u0447\u0430\u0442\u0435\u043B\u044F (\u0434\u043B\u044F \u043F\u043E\u0441\u0442\u0443\u043F\u043B\u0435\u043D\u0438\u0439 \u0438 \u043F\u0435\u0440\u0435\u0432\u043E\u0434\u043E\u0432)',
			)
			.nullable()
			.nullish(),
		counterpartyId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0440\u0430\u0433\u0435\u043D\u0442\u0430',
			)
			.nullable()
			.nullish(),
	})
	.describe(
		'\u0424\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u0430\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F',
	) as z.ZodType<UpdateTransactionDto>;
