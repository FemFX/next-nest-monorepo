import { z } from 'zod';
import { getCounterpartiesResponseSchema } from '../getCounterpartiesResponseSchema';

export const getCounterpartiesQueryParamsSchema = z
	.object({ isArchived: z.boolean().optional() })
	.optional();

export const getCounterparties200Schema = z.lazy(
	() => getCounterpartiesResponseSchema,
);

export const getCounterpartiesQueryResponseSchema = z.lazy(
	() => getCounterpartiesResponseSchema,
);
