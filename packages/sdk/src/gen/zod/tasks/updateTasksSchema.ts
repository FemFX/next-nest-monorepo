import { z } from 'zod';
import { updateManyTasksDtoSchema } from '../updateManyTasksDtoSchema';
import { updateTasksResponseSchema } from '../updateTasksResponseSchema';

export const updateTasks200Schema = z.lazy(() => updateTasksResponseSchema);

export const updateTasksMutationRequestSchema = z.lazy(
	() => updateManyTasksDtoSchema,
);

export const updateTasksMutationResponseSchema = z.lazy(
	() => updateTasksResponseSchema,
);
