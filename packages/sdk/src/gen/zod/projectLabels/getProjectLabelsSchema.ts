import { z } from 'zod';
import { getProjectLabelsResponseSchema } from '../getProjectLabelsResponseSchema';

export const getProjectLabels200Schema = z.lazy(
	() => getProjectLabelsResponseSchema,
);

export const getProjectLabelsQueryResponseSchema = z.lazy(
	() => getProjectLabelsResponseSchema,
);
