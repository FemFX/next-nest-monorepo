import { z } from 'zod';
import { getArchitecturalProjectOptionsResponseSchema } from '../getArchitecturalProjectOptionsResponseSchema';

export const getArchitecturalProjectOptionsQueryParamsSchema = z
	.object({ excludeIds: z.array(z.coerce.string()).optional() })
	.optional();

export const getArchitecturalProjectOptions200Schema = z.lazy(
	() => getArchitecturalProjectOptionsResponseSchema,
);

export const getArchitecturalProjectOptionsQueryResponseSchema = z.lazy(
	() => getArchitecturalProjectOptionsResponseSchema,
);
