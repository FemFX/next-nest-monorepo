import { z } from 'zod';
import type { FinancialAccountEntity } from '../types/FinancialAccountEntity';
import { financialAccountTypeSchema } from './financialAccountTypeSchema';

/**
 * @description Финансовый счет
 */
export const financialAccountEntitySchema = z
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
		type: z.lazy(() => financialAccountTypeSchema),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		correspondentAccount: z.coerce
			.string()
			.min(20)
			.max(20)
			.describe('\u041A\u043E\u0440\u0440. \u0441\u0447\u0435\u0442')
			.nullable()
			.nullish(),
		number: z.coerce
			.string()
			.min(20)
			.max(20)
			.describe('\u041D\u043E\u043C\u0435\u0440 \u0441\u0447\u0435\u0442\u0430')
			.nullable()
			.nullish(),
		bankCode: z.coerce
			.string()
			.min(9)
			.max(9)
			.describe('\u0411\u0418\u041A')
			.nullable()
			.nullish(),
		bankName: z.coerce
			.string()
			.max(255)
			.describe(
				'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0431\u0430\u043D\u043A\u0430',
			)
			.nullable(),
		initialBalance: z.coerce
			.number()
			.describe(
				'\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043B\u0430\u043D\u0441',
			),
		currentBalance: z.coerce
			.number()
			.describe(
				'\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u0431\u0430\u043B\u0430\u043D\u0441',
			),
	})
	.describe(
		'\u0424\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u044B\u0439 \u0441\u0447\u0435\u0442',
	) as z.ZodType<FinancialAccountEntity>;
