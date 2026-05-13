import { z } from 'zod';
import { getSettingsResponseSchema } from '../getSettingsResponseSchema';

export const getSettings200Schema = z.lazy(() => getSettingsResponseSchema);

export const getSettingsQueryResponseSchema = z.lazy(
	() => getSettingsResponseSchema,
);
