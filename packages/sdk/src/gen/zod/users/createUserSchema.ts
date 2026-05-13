import { z } from 'zod';
import { createUserDtoSchema } from '../createUserDtoSchema';
import { userEntitySchema } from '../userEntitySchema';

export const createUser201Schema = z.lazy(() => userEntitySchema);

export const createUserMutationRequestSchema = z.lazy(
	() => createUserDtoSchema,
);

export const createUserMutationResponseSchema = z.lazy(() => userEntitySchema);
