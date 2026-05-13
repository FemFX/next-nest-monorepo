import { z } from 'zod';
import { createFolderDtoSchema } from '../createFolderDtoSchema';
import { folderEntitySchema } from '../folderEntitySchema';

export const createFolder200Schema = z.lazy(() => folderEntitySchema);

export const createFolderMutationRequestSchema = z.lazy(
	() => createFolderDtoSchema,
);

export const createFolderMutationResponseSchema = z.lazy(
	() => folderEntitySchema,
);
