import { z } from 'zod';
import type { GetOAuthAccountsResponse } from '../types/GetOAuthAccountsResponse';
import { oAuthProviderSchema } from './oAuthProviderSchema';

export const getOAuthAccountsResponseSchema = z.array(
	z.object({
		providerId: z.lazy(() => oAuthProviderSchema),
		providerUserId: z.coerce
			.string()
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0443 \u043F\u0440\u043E\u0432\u0430\u0439\u0434\u0435\u0440\u0430',
			),
		email: z.coerce
			.string()
			.email()
			.describe(
				'\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F (\u0435\u0441\u043B\u0438 \u0434\u043E\u0441\u0442\u0443\u043F\u043D\u0430)',
			)
			.optional(),
		userId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0432 \u0441\u0438\u0441\u0442\u0435\u043C\u0435',
			),
	}),
) as z.ZodType<GetOAuthAccountsResponse>;
