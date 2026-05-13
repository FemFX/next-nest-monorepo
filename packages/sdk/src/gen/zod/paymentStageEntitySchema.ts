import { z } from 'zod';
import type { PaymentStageEntity } from '../types/PaymentStageEntity';
import { transactionCategorySchema } from './transactionCategorySchema';
import { transactionKindSchema } from './transactionKindSchema';
import { transactionTypeSchema } from './transactionTypeSchema';

/**
 * @description Плановый платеж
 */
export const paymentStageEntitySchema = z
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
		title: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
		date: z.coerce
			.date()
			.describe(
				'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
			),
		amount: z.coerce
			.number()
			.min(0)
			.describe(
				'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			),
		isPaid: z.boolean().describe('\u041E\u043F\u043B\u0430\u0447\u0435\u043D?'),
		paidAmount: z.coerce
			.number()
			.describe(
				'\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043D\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
			),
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
		projectTitle: z.coerce
			.string()
			.describe('\u041F\u0440\u043E\u0435\u043A\u0442')
			.optional(),
		architecturalProjectTitle: z.coerce
			.string()
			.describe(
				'\u0410\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u044B\u0439 \u043F\u0440\u043E\u0435\u043A\u0442',
			)
			.optional(),
		accountTitle: z.coerce
			.string()
			.describe('\u0421\u0447\u0435\u0442')
			.optional(),
		articleTitle: z.coerce
			.string()
			.describe('\u0421\u0442\u0430\u0442\u044C\u044F')
			.optional(),
		workActTitle: z.coerce
			.string()
			.describe('\u0410\u043A\u0442 \u0440\u0430\u0431\u043E\u0442')
			.optional(),
		orderTitle: z.coerce
			.string()
			.describe('\u0417\u0430\u043A\u0430\u0437')
			.optional(),
		projectAgreementTitle: z.coerce
			.string()
			.describe(
				'\u0414\u043E\u043F \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u0435',
			)
			.optional(),
		cashFlows: z
			.array(
				z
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
						amount: z.coerce
							.number()
							.min(0)
							.describe('\u0421\u0443\u043C\u043C\u0430'),
						comment: z.coerce
							.string()
							.max(255)
							.describe(
								'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
							),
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
						article: z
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
									.describe(
										'Id \u0440\u043E\u0434\u0438\u0442\u0435\u043B\u044F',
									)
									.nullable()
									.nullish(),
							})
							.describe(
								'\u0424\u0438\u043D\u0430\u043D\u0441\u043E\u0432\u0430\u044F \u0441\u0442\u0430\u0442\u044C\u044F',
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
						entityTitle: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0441\u0432\u044F\u0437\u0438',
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
						paymentStageTitle: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u0442\u0430\u043F\u0430 \u043E\u043F\u043B\u0430\u0442\u044B',
							)
							.optional(),
						projectStageTitle: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u044D\u0442\u0430\u043F\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
							)
							.optional(),
						transactionTitle: z.coerce
							.string()
							.describe(
								'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
							),
						transactionComment: z.coerce
							.string()
							.describe(
								'\u041F\u0440\u0438\u043C\u0435\u0447\u0430\u043D\u0438\u0435 \u043A \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438',
							)
							.optional(),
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
			.describe(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u0434\u0435\u043D\u0435\u0436\u043D\u044B\u0445 \u043F\u043E\u0442\u043E\u043A\u043E\u0432 (\u0414\u0414\u0421)',
			),
		projectStages: z
			.array(
				z
					.object({
						percent: z.coerce
							.number()
							.min(0)
							.describe('\u0421\u0443\u043C\u043C\u0430'),
						paymentStageId: z.coerce
							.number()
							.int()
							.min(1)
							.describe(
								'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u043E\u043F\u043B\u0430\u0442\u044B',
							),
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
			.describe(
				'\u0421\u043F\u0438\u0441\u043E\u043A \u044D\u0442\u0430\u043F\u043E\u0432 \u043E\u043F\u043B\u0430\u0442\u044B',
			),
	})
	.describe(
		'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0442\u0435\u0436',
	) as z.ZodType<PaymentStageEntity>;
