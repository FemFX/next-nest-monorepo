import { z } from 'zod';
import { pathOAuthProviderSchema } from '../pathOAuthProviderSchema';

export const linkOAuthAccountCallbackPathParamsSchema = z.object({
	provider: z.lazy(() => pathOAuthProviderSchema),
});

export const linkOAuthAccountCallbackQueryParamsSchema = z
	.object({
		state: z.coerce.string().optional(),
		code: z.coerce.string().optional(),
	})
	.optional();

export const linkOAuthAccountCallback200Schema = z.unknown();

export const linkOAuthAccountCallbackQueryResponseSchema = z.unknown();
