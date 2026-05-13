import { z } from 'zod';
import { reorderProjectsBodySchema } from '../reorderProjectsBodySchema';
import { reorderProjectsResponseSchema } from '../reorderProjectsResponseSchema';

export const reorderProjects200Schema = z.lazy(
	() => reorderProjectsResponseSchema,
);

export const reorderProjectsMutationRequestSchema = z.lazy(
	() => reorderProjectsBodySchema,
);

export const reorderProjectsMutationResponseSchema = z.lazy(
	() => reorderProjectsResponseSchema,
);
