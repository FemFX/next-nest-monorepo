import { z } from 'zod';
import { reorderTasksDtoSchema } from '../reorderTasksDtoSchema';
import { reorderTasksResponseSchema } from '../reorderTasksResponseSchema';

export const reorderTasks200Schema = z.lazy(() => reorderTasksResponseSchema);

export const reorderTasksMutationRequestSchema = z.lazy(
	() => reorderTasksDtoSchema,
);

export const reorderTasksMutationResponseSchema = z.lazy(
	() => reorderTasksResponseSchema,
);
