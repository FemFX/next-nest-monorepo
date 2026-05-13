import { z } from 'zod';
import { getProjectReportsResponseSchema } from '../getProjectReportsResponseSchema';

export const getProjectReportsQueryParamsSchema = z
	.object({
		projectId: z.coerce.number().optional(),
		isOpen: z.boolean().optional(),
	})
	.optional();

export const getProjectReports200Schema = z.lazy(
	() => getProjectReportsResponseSchema,
);

export const getProjectReportsQueryResponseSchema = z.lazy(
	() => getProjectReportsResponseSchema,
);
