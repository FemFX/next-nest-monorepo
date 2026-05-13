import { z } from 'zod';
import { getProjectWorksResponseSchema } from '../getProjectWorksResponseSchema';

export const getProjectWorksQueryParamsSchema = z
	.object({
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		stageId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
	})
	.optional();

export const getProjectWorks200Schema = z.lazy(
	() => getProjectWorksResponseSchema,
);

export const getProjectWorksQueryResponseSchema = z.lazy(
	() => getProjectWorksResponseSchema,
);
