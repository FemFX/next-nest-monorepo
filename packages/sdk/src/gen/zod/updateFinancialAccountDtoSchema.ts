import { z } from 'zod';
import type { UpdateFinancialAccountDto } from '../types/UpdateFinancialAccountDto';
import { financialAccountTypeSchema } from './financialAccountTypeSchema';

/**
 * @description Схема для обновления финансового счета
 */
export const updateFinancialAccountDtoSchema = z
	.object({
		type: z.lazy(() => financialAccountTypeSchema).optional(),
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
			.optional(),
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
			.nullable()
			.nullish(),
		initialBalance: z.coerce
			.number()
			.describe(
				'\u041D\u0430\u0447\u0430\u043B\u044C\u043D\u044B\u0439 \u0431\u0430\u043B\u0430\u043D\u0441',
			)
			.optional(),
	})
	.describe(
		'\u0421\u0445\u0435\u043C\u0430 \u0434\u043B\u044F \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u0444\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u043E\u0433\u043E \u0441\u0447\u0435\u0442\u0430',
	) as z.ZodType<UpdateFinancialAccountDto>;
