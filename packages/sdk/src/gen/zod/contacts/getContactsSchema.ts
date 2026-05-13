import { z } from 'zod';
import { getContactsResponseSchema } from '../getContactsResponseSchema';

export const getContacts200Schema = z.lazy(() => getContactsResponseSchema);

export const getContactsQueryResponseSchema = z.lazy(
	() => getContactsResponseSchema,
);
