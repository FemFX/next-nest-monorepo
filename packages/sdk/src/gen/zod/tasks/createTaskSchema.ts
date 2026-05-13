import { z } from 'zod';
import { createTaskDtoSchema } from '../createTaskDtoSchema';
import { taskEntitySchema } from '../taskEntitySchema';

export const createTask200Schema = z.lazy(() => taskEntitySchema);

export const createTaskMutationRequestSchema = z.lazy(
	() => createTaskDtoSchema,
);

export const createTaskMutationResponseSchema = z.lazy(() => taskEntitySchema);
