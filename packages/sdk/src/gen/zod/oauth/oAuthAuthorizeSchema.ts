import { z } from 'zod';
import { pathOAuthProviderSchema } from '../pathOAuthProviderSchema';

export const oAuthAuthorizePathParamsSchema = z.object({
	provider: z.lazy(() => pathOAuthProviderSchema),
});

export const oAuthAuthorize302Schema = z.unknown();

export const oAuthAuthorizeQueryResponseSchema = z.unknown();
