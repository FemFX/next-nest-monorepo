import { z } from 'zod';
import { getTrashObjectsResponseSchema } from '../getTrashObjectsResponseSchema';

export const getTrashObjects200Schema = z.lazy(
	() => getTrashObjectsResponseSchema,
);

export const getTrashObjectsQueryResponseSchema = z.lazy(
	() => getTrashObjectsResponseSchema,
);
