import { z } from 'zod';
import { getResourcesOptionsResponseSchema } from '../getResourcesOptionsResponseSchema';

export const getResourcesOptionsQueryParamsSchema = z
	.object({
		excludeWithWorkId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
	})
	.optional();

export const getResourcesOptions200Schema = z.lazy(
	() => getResourcesOptionsResponseSchema,
);

export const getResourcesOptionsQueryResponseSchema = z.lazy(
	() => getResourcesOptionsResponseSchema,
);
