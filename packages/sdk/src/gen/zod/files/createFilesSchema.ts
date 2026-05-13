import { z } from 'zod';
import { createFilesResponseSchema } from '../createFilesResponseSchema';
import { createManyFilesDtoSchema } from '../createManyFilesDtoSchema';

export const createFiles200Schema = z.lazy(() => createFilesResponseSchema);

export const createFilesMutationRequestSchema = z.lazy(
	() => createManyFilesDtoSchema,
);

export const createFilesMutationResponseSchema = z.lazy(
	() => createFilesResponseSchema,
);
