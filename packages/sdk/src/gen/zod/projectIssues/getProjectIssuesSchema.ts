import { z } from 'zod';
import { getProjectIssuesResponseSchema } from '../getProjectIssuesResponseSchema';
import { projectIssueTypeSchema } from '../projectIssueTypeSchema';

export const getProjectIssuesQueryParamsSchema = z
	.object({
		type: z.lazy(() => projectIssueTypeSchema).optional(),
		projectWorkId: z.coerce.number().optional(),
		projectId: z.coerce.number().optional(),
	})
	.optional();

export const getProjectIssues200Schema = z.lazy(
	() => getProjectIssuesResponseSchema,
);

export const getProjectIssuesQueryResponseSchema = z.lazy(
	() => getProjectIssuesResponseSchema,
);
