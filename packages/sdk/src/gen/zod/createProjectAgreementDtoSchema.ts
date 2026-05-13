import { z } from 'zod';
import type { CreateProjectAgreementDto } from '../types/CreateProjectAgreementDto';

export const createProjectAgreementDtoSchema = z.object({
	number: z.coerce
		.string()
		.min(1)
		.describe(
			'\u041D\u043E\u043C\u0435\u0440 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
		),
	title: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435 \u0434\u043E\u043F\u043E\u043B\u043D\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u0441\u043E\u0433\u043B\u0430\u0448\u0435\u043D\u0438\u044F',
		),
	documentText: z.coerce
		.string()
		.min(1)
		.describe(
			'\u0422\u0435\u043A\u0441\u0442 \u0434\u043E\u043A\u0443\u043C\u0435\u043D\u0442\u0430',
		),
	durationChange: z.coerce
		.number()
		.describe(
			'\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0441\u0440\u043E\u043A\u0430 \u0432 \u0434\u043D\u044F\u0445',
		)
		.optional(),
	amountChange: z.coerce
		.number()
		.describe(
			'\u0418\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0435 \u0441\u0443\u043C\u043C\u044B',
		)
		.optional(),
	signedDate: z
		.union([
			z.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			]),
			z.null(),
		])
		.optional(),
	payments: z
		.array(
			z
				.object({
					title: z.coerce
						.string()
						.min(1)
						.max(255)
						.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
					description: z
						.union([z.coerce.string(), z.null()])
						.describe(
							'\u041A\u043E\u043C\u043C\u0435\u043D\u0442\u0430\u0440\u0438\u0439',
						)
						.optional(),
					type: z
						.union([z.coerce.string(), z.coerce.string()])
						.describe(
							'\u0422\u0438\u043F \u0442\u0440\u0430\u043D\u0437\u0430\u043A\u0446\u0438\u0438 (income/outcome)',
						),
					date: z
						.union([z.coerce.date(), z.null()])
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0432 \u0444\u043E\u0440\u043C\u0430\u0442\u0435 ISO 8601',
						)
						.optional(),
					amount: z.coerce
						.number()
						.min(0)
						.describe(
							'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0441\u0443\u043C\u043C\u0430',
						),
					projectId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					architecturalProjectId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					projectAgreementId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					supplyOrderId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					projectContractId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					architecturalProjectContractId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					workActId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					counterpartyId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
						.optional(),
					accountId: z
						.union([z.coerce.number(), z.null()])
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						)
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
					'\u041F\u043B\u0430\u043D\u043E\u0432\u044B\u0439 \u043F\u043B\u0430\u0442\u0435\u0436',
				),
		)
		.optional(),
	changedItems: z
		.array(
			z.object({
				lineId: z.coerce
					.number()
					.min(1)
					.describe(
						'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
					),
				value: z.coerce.string(),
			}),
		)
		.optional(),
	newItems: z.array(z.object({ value: z.coerce.string() })).optional(),
	isSigned: z.boolean().optional(),
}) as z.ZodType<CreateProjectAgreementDto>;
