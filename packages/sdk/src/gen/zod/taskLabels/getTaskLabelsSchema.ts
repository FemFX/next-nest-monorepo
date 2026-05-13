import { z } from 'zod';
import { getTaskLabelsResponseSchema } from '../getTaskLabelsResponseSchema';

export const getTaskLabels200Schema = z.lazy(() => getTaskLabelsResponseSchema);

export const getTaskLabelsQueryResponseSchema = z.lazy(
	() => getTaskLabelsResponseSchema,
);
