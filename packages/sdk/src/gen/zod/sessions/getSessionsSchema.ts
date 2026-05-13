import { z } from 'zod';
import { getSessionsResponseSchema } from '../getSessionsResponseSchema';

export const getSessions200Schema = z.lazy(() => getSessionsResponseSchema);

export const getSessionsQueryResponseSchema = z.lazy(
	() => getSessionsResponseSchema,
);
