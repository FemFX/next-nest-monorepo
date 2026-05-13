import { z } from 'zod';
import { getTasksOptionsResponseSchema } from '../getTasksOptionsResponseSchema';

export const getTasksOptions200Schema = z.lazy(
	() => getTasksOptionsResponseSchema,
);

export const getTasksOptionsQueryResponseSchema = z.lazy(
	() => getTasksOptionsResponseSchema,
);
