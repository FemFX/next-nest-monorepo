import { z } from 'zod';
import { pathOAuthProviderSchema } from '../pathOAuthProviderSchema';

export const oAuthCallbackPathParamsSchema = z.object({
	provider: z.lazy(() => pathOAuthProviderSchema),
});

export const oAuthCallbackQueryParamsSchema = z
	.object({
		state: z.coerce.string().optional(),
		code: z.coerce.string().optional(),
	})
	.optional();

export const oAuthCallback200Schema = z.unknown();

export const oAuthCallbackQueryResponseSchema = z.unknown();
