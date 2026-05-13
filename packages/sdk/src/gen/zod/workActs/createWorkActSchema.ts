import { z } from 'zod';
import { createWorkActDtoSchema } from '../createWorkActDtoSchema';
import { workActEntitySchema } from '../workActEntitySchema';

export const createWorkAct200Schema = z.lazy(() => workActEntitySchema);

export const createWorkActMutationRequestSchema = z.lazy(
	() => createWorkActDtoSchema,
);

export const createWorkActMutationResponseSchema = z.lazy(
	() => workActEntitySchema,
);
