import { z } from 'zod';
import { createTaskLabelDtoSchema } from '../createTaskLabelDtoSchema';
import { taskLabelEntitySchema } from '../taskLabelEntitySchema';

export const createTaskLabel200Schema = z.lazy(() => taskLabelEntitySchema);

export const createTaskLabelMutationRequestSchema = z.lazy(
	() => createTaskLabelDtoSchema,
);

export const createTaskLabelMutationResponseSchema = z.lazy(
	() => taskLabelEntitySchema,
);
