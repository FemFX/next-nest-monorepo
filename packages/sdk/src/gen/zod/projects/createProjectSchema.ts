import { z } from 'zod';
import { createProjectDtoSchema } from '../createProjectDtoSchema';
import { projectEntitySchema } from '../projectEntitySchema';

export const createProject200Schema = z.lazy(() => projectEntitySchema);

export const createProjectMutationRequestSchema = z.lazy(
	() => createProjectDtoSchema,
);

export const createProjectMutationResponseSchema = z.lazy(
	() => projectEntitySchema,
);
