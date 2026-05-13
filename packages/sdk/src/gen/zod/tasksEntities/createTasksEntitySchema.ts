import { z } from 'zod';
import { assignTasksDtoSchema } from '../assignTasksDtoSchema';
import { createTasksEntityResponseSchema } from '../createTasksEntityResponseSchema';

export const createTasksEntity200Schema = z.lazy(
	() => createTasksEntityResponseSchema,
);

export const createTasksEntityMutationRequestSchema = z.lazy(
	() => assignTasksDtoSchema,
);

export const createTasksEntityMutationResponseSchema = z.lazy(
	() => createTasksEntityResponseSchema,
);
