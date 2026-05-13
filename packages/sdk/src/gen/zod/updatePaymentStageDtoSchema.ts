import { z } from 'zod';
import type { UpdatePaymentStageDto } from '../types/UpdatePaymentStageDto';

/**
 * @description Плановый платеж
 */
export const updatePaymentStageDtoSchema = z
	.object({
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435')
			.optional(),
		date: z.coerce
			.date()
			.describe(
				'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
			)
			.optional(),
		amount: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			)
			.optional(),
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
		projectStages: z
			.array(
				z
					.object({
						percent: z.coerce
							.number()
							.min(0)
							.describe('\u0421\u0443\u043C\u043C\u0430'),
						projectStageId: z.coerce
							.number()
							.int()
							.min(1)
							.describe(
								'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
							),
					})
					.describe(
						'\u0417\u0430\u043F\u0438\u0441\u044C \u043E \u0434\u0432\u0438\u0436\u0435\u043D\u0438\u0438 \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0445 \u0441\u0440\u0435\u0434\u0441\u0442\u0432',
					),
			)
			.optional(),
	})
	.describe(
		'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0442\u0435\u0436',
	) as z.ZodType<UpdatePaymentStageDto>;
