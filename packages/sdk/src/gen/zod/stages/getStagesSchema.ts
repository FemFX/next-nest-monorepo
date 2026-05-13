import { z } from 'zod';
import { getStagesResponseSchema } from '../getStagesResponseSchema';

export const getStages200Schema = z.lazy(() => getStagesResponseSchema);

export const getStagesQueryResponseSchema = z.lazy(
	() => getStagesResponseSchema,
);
