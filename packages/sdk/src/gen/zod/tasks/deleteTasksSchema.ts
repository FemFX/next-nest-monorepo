import { z } from 'zod';
import { deleteManyTasksDtoSchema } from '../deleteManyTasksDtoSchema';
import { deleteTasksResponseSchema } from '../deleteTasksResponseSchema';

export const deleteTasks200Schema = z.lazy(() => deleteTasksResponseSchema);

export const deleteTasksMutationRequestSchema = z.lazy(
	() => deleteManyTasksDtoSchema,
);

export const deleteTasksMutationResponseSchema = z.lazy(
	() => deleteTasksResponseSchema,
);
