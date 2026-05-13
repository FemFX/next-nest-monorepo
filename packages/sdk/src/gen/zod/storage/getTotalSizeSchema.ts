import { z } from 'zod';
import { getTotalSizeResponseSchema } from '../getTotalSizeResponseSchema';

export const getTotalSize200Schema = z.lazy(() => getTotalSizeResponseSchema);

export const getTotalSizeQueryResponseSchema = z.lazy(
	() => getTotalSizeResponseSchema,
);
