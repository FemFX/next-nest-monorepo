import { z } from 'zod';
import { commentableEntitySchema } from '../commentableEntitySchema';
import { getCommentsResponseSchema } from '../getCommentsResponseSchema';

export const getCommentsQueryParamsSchema = z
	.object({
		entityId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		entityType: z.lazy(() => commentableEntitySchema).optional(),
	})
	.optional();

export const getComments200Schema = z.lazy(() => getCommentsResponseSchema);

export const getCommentsQueryResponseSchema = z.lazy(
	() => getCommentsResponseSchema,
);
