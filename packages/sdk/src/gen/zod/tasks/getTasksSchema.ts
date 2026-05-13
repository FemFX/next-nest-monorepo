import { z } from 'zod';
import { getTasksResponseSchema } from '../getTasksResponseSchema';
import { taskableEntitySchema } from '../taskableEntitySchema';

export const getTasksQueryParamsSchema = z
	.object({
		entityId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		entityType: z.lazy(() => taskableEntitySchema).optional(),
		isArchived: z.boolean().optional(),
		userId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
	})
	.optional();

export const getTasks200Schema = z.lazy(() => getTasksResponseSchema);

export const getTasksQueryResponseSchema = z.lazy(() => getTasksResponseSchema);
