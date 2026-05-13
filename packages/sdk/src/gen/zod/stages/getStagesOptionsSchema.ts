import { z } from 'zod';
import { getStagesOptionsResponseSchema } from '../getStagesOptionsResponseSchema';

export const getStagesOptions200Schema = z.lazy(
	() => getStagesOptionsResponseSchema,
);

export const getStagesOptionsQueryResponseSchema = z.lazy(
	() => getStagesOptionsResponseSchema,
);
