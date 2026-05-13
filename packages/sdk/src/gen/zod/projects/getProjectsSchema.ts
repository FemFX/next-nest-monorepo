import { z } from 'zod';
import { getProjectsResponseSchema } from '../getProjectsResponseSchema';
import { projectStatusSchema } from '../projectStatusSchema';

export const getProjectsQueryParamsSchema = z
	.object({
		userId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		taskId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		status: z.lazy(() => projectStatusSchema).optional(),
	})
	.optional();

export const getProjects200Schema = z.lazy(() => getProjectsResponseSchema);

export const getProjectsQueryResponseSchema = z.lazy(
	() => getProjectsResponseSchema,
);
