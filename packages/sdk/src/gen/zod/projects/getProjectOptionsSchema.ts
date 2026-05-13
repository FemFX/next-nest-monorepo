import { z } from 'zod';
import { getProjectOptionsResponseSchema } from '../getProjectOptionsResponseSchema';

export const getProjectOptions200Schema = z.lazy(
	() => getProjectOptionsResponseSchema,
);

export const getProjectOptionsQueryResponseSchema = z.lazy(
	() => getProjectOptionsResponseSchema,
);
