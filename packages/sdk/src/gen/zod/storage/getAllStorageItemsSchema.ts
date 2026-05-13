import { z } from 'zod';
import { getAllStorageItemsResponseSchema } from '../getAllStorageItemsResponseSchema';

export const getAllStorageItems200Schema = z.lazy(
	() => getAllStorageItemsResponseSchema,
);

export const getAllStorageItemsQueryResponseSchema = z.lazy(
	() => getAllStorageItemsResponseSchema,
);
