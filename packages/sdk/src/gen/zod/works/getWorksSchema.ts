import { z } from 'zod';
import { getWorksResponseSchema } from '../getWorksResponseSchema';

export const getWorks200Schema = z.lazy(() => getWorksResponseSchema);

export const getWorksQueryResponseSchema = z.lazy(() => getWorksResponseSchema);
