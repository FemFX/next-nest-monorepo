import { z } from 'zod';
import { deleteFoldersResponseSchema } from '../deleteFoldersResponseSchema';
import { deleteManyFoldersDtoSchema } from '../deleteManyFoldersDtoSchema';

export const deleteFolders200Schema = z.lazy(() => deleteFoldersResponseSchema);

export const deleteFoldersMutationRequestSchema = z.lazy(
	() => deleteManyFoldersDtoSchema,
);

export const deleteFoldersMutationResponseSchema = z.lazy(
	() => deleteFoldersResponseSchema,
);
