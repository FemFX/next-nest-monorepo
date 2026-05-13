import { z } from 'zod';
import { architecturalProjectStatusSchema } from '../architecturalProjectStatusSchema';
import { getArchitecturalProjectsResponseSchema } from '../getArchitecturalProjectsResponseSchema';

export const getArchitecturalProjectsQueryParamsSchema = z
	.object({
		status: z.lazy(() => architecturalProjectStatusSchema).optional(),
		excludeIds: z.array(z.coerce.string()).optional(),
		projectId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			)
			.optional(),
		isArchived: z.boolean().optional(),
	})
	.optional();

export const getArchitecturalProjects200Schema = z.lazy(
	() => getArchitecturalProjectsResponseSchema,
);

export const getArchitecturalProjectsQueryResponseSchema = z.lazy(
	() => getArchitecturalProjectsResponseSchema,
);
