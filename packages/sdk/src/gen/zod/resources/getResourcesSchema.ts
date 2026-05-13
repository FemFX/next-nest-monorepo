import { z } from 'zod';
import { getResourcesResponseSchema } from '../getResourcesResponseSchema';

export const getResources200Schema = z.lazy(() => getResourcesResponseSchema);

export const getResourcesQueryResponseSchema = z.lazy(
	() => getResourcesResponseSchema,
);
