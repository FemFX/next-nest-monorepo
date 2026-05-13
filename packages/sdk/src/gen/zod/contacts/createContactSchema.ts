import { z } from 'zod';
import { contactEntitySchema } from '../contactEntitySchema';
import { createContactDtoSchema } from '../createContactDtoSchema';

export const createContact200Schema = z.lazy(() => contactEntitySchema);

export const createContactMutationRequestSchema = z.lazy(
	() => createContactDtoSchema,
);

export const createContactMutationResponseSchema = z.lazy(
	() => contactEntitySchema,
);
