import { z } from 'zod';
import { storageObjectEntitySchema } from '../storageObjectEntitySchema';

export const getStorageObjectPathParamsSchema = z.object({
	id: z.coerce.string(),
});

export const getStorageObject200Schema = z.lazy(
	() => storageObjectEntitySchema,
);

export const getStorageObjectQueryResponseSchema = z.lazy(
	() => storageObjectEntitySchema,
);
