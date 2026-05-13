import { z } from 'zod';
import type { CreateCashFlowDto } from '../types/CreateCashFlowDto';

/**
 * @description Запись о движении денежных средств
 */
export const createCashFlowDtoSchema = z
	.object({
		amount: z.coerce.number().min(0).describe('\u0421\u0443\u043C\u043C\u0430'),
		comment: z.coerce
			.string()
			.max(255)
			.describe(
				'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
			)
			.optional(),
		transactionId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
			),
		articleId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0442\u0430\u0442\u044C\u0438 \u0443\u0447\u0435\u0442\u0430',
			)
			.nullable()
			.nullish(),
		projectId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			)
			.nullable()
			.nullish(),
		architecturalProjectId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			)
			.nullable()
			.nullish(),
		planPaymentId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043B\u0430\u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043B\u0430\u0442\u0435\u0436\u0430',
			)
			.nullable()
			.nullish(),
		paymentStageId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u043E\u043F\u043B\u0430\u0442\u044B',
			)
			.nullable()
			.nullish(),
		projectStageId: z.coerce
			.number()
			.int()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			)
			.nullable()
			.nullish(),
		accrualDate: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u043D\u0430\u0447\u0438\u0441\u043B\u0435\u043D\u0438\u044F \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
			),
	})
	.describe(
		'\u0417\u0430\u043F\u0438\u0441\u044C \u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432',
	) as z.ZodType<CreateCashFlowDto>;
