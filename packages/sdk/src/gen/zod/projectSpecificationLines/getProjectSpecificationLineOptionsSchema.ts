import { z } from 'zod';
import { getProjectSpecificationLineOptionsResponseSchema } from '../getProjectSpecificationLineOptionsResponseSchema';

export const getProjectSpecificationLineOptionsQueryParamsSchema = z
	.object({
		excludeIds: z.array(z.coerce.string()).optional(),
		agreementId: z.coerce.number().optional(),
		projectId: z.coerce.number().optional(),
	})
	.optional();

export const getProjectSpecificationLineOptions200Schema = z.lazy(
	() => getProjectSpecificationLineOptionsResponseSchema,
);

export const getProjectSpecificationLineOptionsQueryResponseSchema = z.lazy(
	() => getProjectSpecificationLineOptionsResponseSchema,
);
