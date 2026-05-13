import { z } from 'zod';
import type { CreateTransactionDto } from '../types/CreateTransactionDto';
import { transactionTypeSchema } from './transactionTypeSchema';

/**
 * @description Финансовая операция
 */
export const createTransactionDtoSchema = z
	.object({
		type: z.lazy(() => transactionTypeSchema),
		date: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
			),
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
			),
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
		cashFlows: z
			.array(
				z
					.object({
						amount: z.coerce
							.number()
							.min(0)
							.describe('\u0421\u0443\u043C\u043C\u0430'),
						comment: z.coerce
							.string()
							.max(255)
							.describe(
								'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
							)
							.optional(),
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
					),
			)
			.describe('\u0414\u0414\u0421')
			.optional(),
		attachments: z
			.array(
				z.object({
					title: z.coerce
						.string()
						.min(1)
						.max(255)
						.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
					objectId: z.coerce
						.string()
						.describe(
							'Id \u043E\u0431\u044A\u0435\u043A\u0442\u0430 \u0432 \u0445\u0440\u0430\u043D\u0438\u043B\u0438\u0449\u0435',
						),
				}),
			)
			.describe('\u0412\u043B\u043E\u0436\u0435\u043D\u0438\u044F')
			.optional(),
	})
	.describe(
		'\u0424\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u0430\u044F \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F',
	) as z.ZodType<CreateTransactionDto>;
