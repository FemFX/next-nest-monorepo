import { z } from 'zod';
import { oAuthAccountEntitySchema } from '../oAuthAccountEntitySchema';
import { pathOAuthProviderSchema } from '../pathOAuthProviderSchema';

export const unlinkOAuthAccountPathParamsSchema = z.object({
	providerUserId: z.coerce.string(),
	providerId: z.lazy(() => pathOAuthProviderSchema),
});

export const unlinkOAuthAccount200Schema = z.lazy(
	() => oAuthAccountEntitySchema,
);

export const unlinkOAuthAccountMutationResponseSchema = z.lazy(
	() => oAuthAccountEntitySchema,
);
