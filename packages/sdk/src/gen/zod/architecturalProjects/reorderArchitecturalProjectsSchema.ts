import { z } from 'zod';
import { reorderArchitecturalProjectsBodySchema } from '../reorderArchitecturalProjectsBodySchema';
import { reorderArchitecturalProjectsResponseSchema } from '../reorderArchitecturalProjectsResponseSchema';

export const reorderArchitecturalProjects200Schema = z.lazy(
	() => reorderArchitecturalProjectsResponseSchema,
);

export const reorderArchitecturalProjectsMutationRequestSchema = z.lazy(
	() => reorderArchitecturalProjectsBodySchema,
);

export const reorderArchitecturalProjectsMutationResponseSchema = z.lazy(
	() => reorderArchitecturalProjectsResponseSchema,
);
