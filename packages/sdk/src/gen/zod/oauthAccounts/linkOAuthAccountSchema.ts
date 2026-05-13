import { z } from 'zod';
import { pathOAuthProviderSchema } from '../pathOAuthProviderSchema';

export const linkOAuthAccountPathParamsSchema = z.object({
	provider: z.lazy(() => pathOAuthProviderSchema),
});

export const linkOAuthAccount200Schema = z.unknown();

export const linkOAuthAccountQueryResponseSchema = z.unknown();
