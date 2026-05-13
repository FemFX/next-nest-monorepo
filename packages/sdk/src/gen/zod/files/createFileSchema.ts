import { z } from 'zod';
import { createFileDtoSchema } from '../createFileDtoSchema';
import { fileEntitySchema } from '../fileEntitySchema';

export const createFile200Schema = z.lazy(() => fileEntitySchema);

export const createFileMutationRequestSchema = z.lazy(
	() => createFileDtoSchema,
);

export const createFileMutationResponseSchema = z.lazy(() => fileEntitySchema);
