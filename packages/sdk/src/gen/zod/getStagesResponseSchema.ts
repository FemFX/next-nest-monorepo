import { z } from 'zod';
import type { GetStagesResponse } from '../types/GetStagesResponse';
import { resourceTypeSchema } from './resourceTypeSchema';
import { unitMeasureEntitySchema } from './unitMeasureEntitySchema';

export const getStagesResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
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
		description: z.union([z.coerce.string(), z.null()]),
		works: z.array(
			z.object({
				work: z.object({
					id: z.coerce
						.number()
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
					description: z.union([z.coerce.string(), z.null()]),
					duration: z.coerce
						.number()
						.describe(
							'\u0411\u0430\u0437\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0434\u043E\u043B\u0436\u0438\u0442\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C (\u0434\u043D\u0438)',
						),
					unitPrice: z.coerce
						.number()
						.describe(
							'\u0426\u0435\u043D\u0430 \u0437\u0430 \u0435\u0434\u0438\u043D\u0438\u0446\u0443',
						),
					unitMeasure: z.lazy(() => unitMeasureEntitySchema),
					unitMeasureId: z.coerce
						.number()
						.min(1)
						.describe(
							'Id \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430',
						),
					resources: z.array(
						z.object({
							volume: z.coerce
								.number()
								.min(0)
								.describe(
									'\u041E\u0431\u044A\u0435\u043C \u0440\u0435\u0441\u0443\u0440\u0441\u0430, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u0437\u0430\u043A\u0430\u0437\u0430\u0442\u044C \u0432 \u0440\u0430\u043C\u043A\u0430\u0445 \u044D\u0442\u043E\u0439 \u0440\u0430\u0431\u043E\u0442\u044B',
								),
							volumeFrozen: z.boolean(),
							resource: z.object({
								id: z.coerce
									.number()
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
								type: z.lazy(() => resourceTypeSchema),
								title: z.coerce
									.string()
									.min(1)
									.max(255)
									.describe('\u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435'),
								description: z.union([z.coerce.string(), z.null()]),
								url: z.union([z.coerce.string(), z.null()]),
								unitPrice: z.coerce
									.number()
									.describe(
										'\u0421\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0440\u0435\u0441\u0443\u0440\u0441\u0430',
									),
								unitMeasure: z.lazy(() => unitMeasureEntitySchema),
								unitMeasureId: z.coerce
									.number()
									.min(1)
									.describe(
										'Id \u0435\u0434\u0438\u043D\u0438\u0446\u044B \u0438\u0437\u043C\u0435\u0440\u0435\u043D\u0438\u044F \u0438\u0437 \u0441\u043F\u0440\u0430\u0432\u043E\u0447\u043D\u0438\u043A\u0430',
									),
								isInteger: z
									.boolean()
									.describe(
										'\u0424\u043B\u0430\u0433 \u0440\u0435\u0441\u0443\u0440\u0441\u0430 \u0441 \u0446\u0435\u043B\u043E\u0447\u0438\u0441\u043B\u0435\u043D\u043D\u044B\u043C \u043E\u0431\u044A\u0435\u043C\u043E\u043C',
									),
								isArchived: z
									.boolean()
									.describe(
										'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
									),
							}),
							resourceId: z.coerce
								.number()
								.min(1)
								.describe('Id \u0440\u0435\u0441\u0443\u0440\u0441\u0430'),
							workId: z.coerce
								.number()
								.min(1)
								.describe('Id \u0440\u0430\u0431\u043E\u0442\u044B'),
						}),
					),
					checklistItems: z.array(z.coerce.string()),
					isArchived: z
						.boolean()
						.describe(
							'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
						),
				}),
				workId: z.coerce
					.number()
					.min(1)
					.describe('Id \u0440\u0430\u0431\u043E\u0442\u044B'),
				stageId: z.coerce
					.number()
					.min(1)
					.describe('Id \u044D\u0442\u0430\u043F\u0430'),
			}),
		),
		checklistItems: z.array(z.coerce.string()),
		isArchived: z
			.boolean()
			.describe(
				'\u0424\u043B\u0430\u0433 \u0430\u0440\u0445\u0438\u0432\u0438\u0440\u043E\u0432\u0430\u043D\u0438\u044F',
			),
	}),
) as z.ZodType<GetStagesResponse>;
