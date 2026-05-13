import { z } from 'zod';
import { commentEntitySchema } from '../commentEntitySchema';
import { createCommentDtoSchema } from '../createCommentDtoSchema';

export const createComment200Schema = z.lazy(() => commentEntitySchema);

export const createCommentMutationRequestSchema = z.lazy(
	() => createCommentDtoSchema,
);

export const createCommentMutationResponseSchema = z.lazy(
	() => commentEntitySchema,
);
