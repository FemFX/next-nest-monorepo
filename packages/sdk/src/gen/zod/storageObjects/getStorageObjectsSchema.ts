import { z } from 'zod';
import { getStorageObjectsResponseSchema } from '../getStorageObjectsResponseSchema';

export const getStorageObjects200Schema = z.lazy(
	() => getStorageObjectsResponseSchema,
);

export const getStorageObjectsQueryResponseSchema = z.lazy(
	() => getStorageObjectsResponseSchema,
);
