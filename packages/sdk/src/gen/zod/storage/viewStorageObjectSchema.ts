import { z } from 'zod';
import { viewStorageObjectResponseSchema } from '../viewStorageObjectResponseSchema';

export const viewStorageObjectPathParamsSchema = z.object({
	id: z.coerce.string(),
});

export const viewStorageObject200Schema = z.lazy(
	() => viewStorageObjectResponseSchema,
);

export const viewStorageObjectQueryResponseSchema = z.lazy(
	() => viewStorageObjectResponseSchema,
);
