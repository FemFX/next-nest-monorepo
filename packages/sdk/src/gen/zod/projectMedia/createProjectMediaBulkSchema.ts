import { z } from 'zod';
import { createManyProjectMediaDtoSchema } from '../createManyProjectMediaDtoSchema';
import { createProjectMediaBulkResponseSchema } from '../createProjectMediaBulkResponseSchema';

export const createProjectMediaBulk200Schema = z.lazy(
	() => createProjectMediaBulkResponseSchema,
);

export const createProjectMediaBulkMutationRequestSchema = z.lazy(
	() => createManyProjectMediaDtoSchema,
);

export const createProjectMediaBulkMutationResponseSchema = z.lazy(
	() => createProjectMediaBulkResponseSchema,
);
