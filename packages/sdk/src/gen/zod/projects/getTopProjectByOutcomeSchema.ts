import { z } from 'zod';
import { getTopProjectByOutcomeResponseSchema } from '../getTopProjectByOutcomeResponseSchema';

export const getTopProjectByOutcome200Schema = z.lazy(
	() => getTopProjectByOutcomeResponseSchema,
);

export const getTopProjectByOutcomeQueryResponseSchema = z.lazy(
	() => getTopProjectByOutcomeResponseSchema,
);
