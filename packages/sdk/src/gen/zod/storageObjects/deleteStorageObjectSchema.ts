import { z } from 'zod';
import { storageObjectEntitySchema } from '../storageObjectEntitySchema';

export const deleteStorageObjectPathParamsSchema = z.object({
	id: z.coerce.string(),
});

export const deleteStorageObject200Schema = z.lazy(
	() => storageObjectEntitySchema,
);

export const deleteStorageObjectMutationResponseSchema = z.lazy(
	() => storageObjectEntitySchema,
);
