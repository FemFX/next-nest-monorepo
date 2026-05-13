import { z } from 'zod';
import { updateFoldersResponseSchema } from '../updateFoldersResponseSchema';
import { updateManyFoldersDtoSchema } from '../updateManyFoldersDtoSchema';

export const updateFolders200Schema = z.lazy(() => updateFoldersResponseSchema);

export const updateFoldersMutationRequestSchema = z.lazy(
	() => updateManyFoldersDtoSchema,
);

export const updateFoldersMutationResponseSchema = z.lazy(
	() => updateFoldersResponseSchema,
);
