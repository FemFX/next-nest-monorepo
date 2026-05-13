import { z } from 'zod';
import { deleteFilesResponseSchema } from '../deleteFilesResponseSchema';
import { deleteManyFilesDtoSchema } from '../deleteManyFilesDtoSchema';

export const deleteFiles200Schema = z.lazy(() => deleteFilesResponseSchema);

export const deleteFilesMutationRequestSchema = z.lazy(
	() => deleteManyFilesDtoSchema,
);

export const deleteFilesMutationResponseSchema = z.lazy(
	() => deleteFilesResponseSchema,
);
