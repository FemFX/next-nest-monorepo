import { z } from 'zod';
import { updateFilesResponseSchema } from '../updateFilesResponseSchema';
import { updateManyFilesDtoSchema } from '../updateManyFilesDtoSchema';

export const updateFiles200Schema = z.lazy(() => updateFilesResponseSchema);

export const updateFilesMutationRequestSchema = z.lazy(
	() => updateManyFilesDtoSchema,
);

export const updateFilesMutationResponseSchema = z.lazy(
	() => updateFilesResponseSchema,
);
