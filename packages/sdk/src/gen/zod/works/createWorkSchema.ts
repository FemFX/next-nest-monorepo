import { z } from 'zod';
import { createWorkDtoSchema } from '../createWorkDtoSchema';
import { workEntitySchema } from '../workEntitySchema';

export const createWork200Schema = z.lazy(() => workEntitySchema);

export const createWorkMutationRequestSchema = z.lazy(
	() => createWorkDtoSchema,
);

export const createWorkMutationResponseSchema = z.lazy(() => workEntitySchema);
