import { z } from 'zod';
import { signInDtoSchema } from '../signInDtoSchema';

export const signIn200Schema = z.unknown();

export const signInMutationRequestSchema = z.lazy(() => signInDtoSchema);

export const signInMutationResponseSchema = z.unknown();
