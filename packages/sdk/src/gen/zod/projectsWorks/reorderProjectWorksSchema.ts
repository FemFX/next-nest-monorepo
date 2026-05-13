import { z } from 'zod';
import { reorderProjectWorksBodySchema } from '../reorderProjectWorksBodySchema';
import { reorderProjectWorksResponseSchema } from '../reorderProjectWorksResponseSchema';

export const reorderProjectWorks200Schema = z.lazy(
	() => reorderProjectWorksResponseSchema,
);

export const reorderProjectWorksMutationRequestSchema = z.lazy(
	() => reorderProjectWorksBodySchema,
);

export const reorderProjectWorksMutationResponseSchema = z.lazy(
	() => reorderProjectWorksResponseSchema,
);
