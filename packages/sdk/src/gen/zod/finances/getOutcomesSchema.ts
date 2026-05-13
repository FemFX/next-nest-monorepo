import { z } from 'zod';
import { incomeOutcomeWidgetEntriesDtoSchema } from '../incomeOutcomeWidgetEntriesDtoSchema';

export const getOutcomesQueryParamsSchema = z
	.object({
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		to: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.optional(),
		from: z
			.union([
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.date(),
				z.coerce.number(),
			])
			.optional(),
	})
	.optional();

export const getOutcomes200Schema = z.lazy(
	() => incomeOutcomeWidgetEntriesDtoSchema,
);

export const getOutcomesQueryResponseSchema = z.lazy(
	() => incomeOutcomeWidgetEntriesDtoSchema,
);
