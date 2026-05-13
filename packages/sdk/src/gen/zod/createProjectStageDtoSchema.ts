import { z } from 'zod';
import type { CreateProjectStageDto } from '../types/CreateProjectStageDto';

export const createProjectStageDtoSchema = z.object({
	stageId: z.coerce
		.number()
		.min(1)
		.describe(
			'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u044D\u0442\u0430\u043F\u0430 \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435',
		),
	description: z.union([z.coerce.string(), z.null()]).optional(),
	isOverhead: z.boolean().default(false).optional(),
	isCanceled: z.boolean().default(false).optional(),
	works: z
		.array(
			z
				.object({
					workId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0440\u0430\u0431\u043E\u0442\u044B \u0432 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0435',
						),
					unitMeasureId: z.coerce
						.number()
						.min(1)
						.describe(
							'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
						),
				})
				.and(
					z.object({
						comment: z.union([z.coerce.string(), z.null()]).optional(),
						order: z.coerce
							.number()
							.describe(
								'\u041F\u043E\u0440\u044F\u0434\u043E\u043A \u0440\u0430\u0431\u043E\u0442\u044B',
							)
							.optional(),
						startedAt: z
							.union([
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.number(),
							])
							.describe(
								'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u043D\u0430\u0447\u0430\u043B\u0430 \u0440\u0430\u0431\u043E\u0442\u044B',
							)
							.optional(),
						completedAt: z
							.union([
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.date(),
								z.coerce.number(),
							])
							.describe(
								'\u041F\u043B\u0430\u043D\u043E\u0432\u0430\u044F \u0434\u0430\u0442\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0438\u044F \u0440\u0430\u0431\u043E\u0442\u044B',
							)
							.optional(),
						isOverhead: z.boolean().default(false).optional(),
						isCanceled: z.boolean().default(false).optional(),
						subcontractorIds: z
							.array(
								z.coerce
									.number()
									.min(1)
									.describe(
										'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
									),
							)
							.optional(),
						resources: z
							.array(
								z.object({
									resourceId: z.coerce
										.number()
										.min(1)
										.describe(
											'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
										),
									comment: z.union([z.coerce.string(), z.null()]).optional(),
									unitMeasureId: z.coerce
										.number()
										.min(1)
										.describe(
											'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
										),
									isInteger: z.boolean().optional(),
									supplierId: z.coerce
										.number()
										.min(1)
										.describe(
											'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
										)
										.optional(),
									volume: z.coerce.number().optional(),
									unitPrice: z.coerce.number().optional(),
									isOverhead: z.boolean().default(false).optional(),
									isCanceled: z.boolean().default(false).optional(),
								}),
							)
							.optional(),
						volume: z.coerce.number().optional(),
						unitPrice: z.coerce.number().optional(),
						workPrice: z.coerce.number().optional(),
						materialPrice: z.coerce.number().optional(),
						otherExpenses: z.coerce.number().optional(),
					}),
				),
		)
		.optional(),
}) as z.ZodType<CreateProjectStageDto>;
