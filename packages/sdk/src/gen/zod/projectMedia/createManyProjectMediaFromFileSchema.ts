import { z } from 'zod';
import { createManyProjectMediaFromFileDtoSchema } from '../createManyProjectMediaFromFileDtoSchema';
import { createManyProjectMediaFromFileResponseSchema } from '../createManyProjectMediaFromFileResponseSchema';

export const createManyProjectMediaFromFile200Schema = z.lazy(
	() => createManyProjectMediaFromFileResponseSchema,
);

export const createManyProjectMediaFromFileMutationRequestSchema = z.lazy(
	() => createManyProjectMediaFromFileDtoSchema,
);

export const createManyProjectMediaFromFileMutationResponseSchema = z.lazy(
	() => createManyProjectMediaFromFileResponseSchema,
);
