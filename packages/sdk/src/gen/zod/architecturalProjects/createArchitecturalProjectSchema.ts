import { z } from 'zod';
import { architecturalProjectEntitySchema } from '../architecturalProjectEntitySchema';
import { createArchitecturalProjectDtoSchema } from '../createArchitecturalProjectDtoSchema';

export const createArchitecturalProject200Schema = z.lazy(
	() => architecturalProjectEntitySchema,
);

export const createArchitecturalProjectMutationRequestSchema = z.lazy(
	() => createArchitecturalProjectDtoSchema,
);

export const createArchitecturalProjectMutationResponseSchema = z.lazy(
	() => architecturalProjectEntitySchema,
);
