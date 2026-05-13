import { z } from 'zod';
import { sessionEntitySchema } from '../sessionEntitySchema';

export const getCurrentSession200Schema = z.lazy(() => sessionEntitySchema);

export const getCurrentSessionQueryResponseSchema = z.lazy(
	() => sessionEntitySchema,
);
