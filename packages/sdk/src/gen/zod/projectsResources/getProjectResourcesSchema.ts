import { z } from 'zod';
import { getProjectResourcesResponseSchema } from '../getProjectResourcesResponseSchema';
import { projectStatusSchema } from '../projectStatusSchema';

export const getProjectResourcesQueryParamsSchema = z
	.object({
		projectStatus: z.lazy(() => projectStatusSchema).optional(),
		projectId: z.coerce.number().optional(),
		workId: z.coerce.number().optional(),
	})
	.optional();

export const getProjectResources200Schema = z.lazy(
	() => getProjectResourcesResponseSchema,
);

export const getProjectResourcesQueryResponseSchema = z.lazy(
	() => getProjectResourcesResponseSchema,
);
