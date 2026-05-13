import { z } from 'zod';
import { storageObjectEntitySchema } from '../storageObjectEntitySchema';

export const getStorageObjectBySha256PathParamsSchema = z.object({
	hash: z.coerce.string(),
});

export const getStorageObjectBySha256200Schema = z.lazy(
	() => storageObjectEntitySchema,
);

export const getStorageObjectBySha256QueryResponseSchema = z.lazy(
	() => storageObjectEntitySchema,
);
