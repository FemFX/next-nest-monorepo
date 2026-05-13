import { z } from 'zod';
import { createResourceDtoSchema } from '../createResourceDtoSchema';
import { resourceEntitySchema } from '../resourceEntitySchema';

export const createResource200Schema = z.lazy(() => resourceEntitySchema);

export const createResourceMutationRequestSchema = z.lazy(
	() => createResourceDtoSchema,
);

export const createResourceMutationResponseSchema = z.lazy(
	() => resourceEntitySchema,
);
