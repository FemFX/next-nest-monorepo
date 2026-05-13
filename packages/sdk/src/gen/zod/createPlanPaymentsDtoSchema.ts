import { z } from 'zod';
import type { CreatePlanPaymentsDto } from '../types/CreatePlanPaymentsDto';
import { planPaymentTypeSchema } from './planPaymentTypeSchema';

export const createPlanPaymentsDtoSchema = z.array(
	z
		.object({
			title: z.coerce
				.string()
				.min(1)
				.max(255)
				.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
			description: z.coerce
				.string()
				.max(255)
				.describe(
					'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
				)
				.nullable()
				.nullish(),
			type: z.lazy(() => planPaymentTypeSchema),
			date: z.coerce
				.date()
				.describe(
					'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
				)
				.nullable()
				.nullish(),
			amount: z.coerce
				.number()
				.min(0)
				.describe(
					'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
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
			projectAgreementId: z.coerce
				.number()
				.int()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0434\u043E\u043F \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
				)
				.nullable()
				.nullish(),
			supplyOrderId: z.coerce
				.number()
				.int()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0437\u0430\u043A\u0430\u0437\u0430',
				)
				.nullable()
				.nullish(),
			projectContractId: z.coerce
				.number()
				.int()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
				)
				.nullable()
				.nullish(),
			architecturalProjectContractId: z.coerce
				.number()
				.int()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0430 \u0430\u0440\u0445\u0438\u0442\u0435\u043A\u0442\u0443\u0440\u043D\u043E\u0433\u043E \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
				)
				.nullable()
				.nullish(),
			workActId: z.coerce
				.number()
				.int()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u043A\u0442\u0430 \u0440\u0430\u0431\u043E\u0442',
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
			accountId: z.coerce
				.number()
				.int()
				.min(1)
				.describe(
					'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0441\u0447\u0435\u0442\u0430',
				)
				.nullable()
				.nullish(),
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
			'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0442\u0435\u0436',
		),
) as z.ZodType<CreatePlanPaymentsDto>;
