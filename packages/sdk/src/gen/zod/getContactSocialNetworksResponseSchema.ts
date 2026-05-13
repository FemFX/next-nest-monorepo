import { z } from 'zod';
import type { GetContactSocialNetworksResponse } from '../types/GetContactSocialNetworksResponse';
import { socialNetworkSchema } from './socialNetworkSchema';

export const getContactSocialNetworksResponseSchema = z.array(
	z.object({
		id: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0423\u043D\u0438\u043A\u0430\u043B\u044C\u043D\u044B\u0439 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440',
			),
		createdAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F',
			),
		updatedAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0433\u043E \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F',
			),
		platform: z.lazy(() => socialNetworkSchema),
		username: z.coerce
			.string()
			.min(1)
			.max(255)
			.describe('\u041B\u043E\u0433\u0438\u043D'),
		url: z.coerce.string().describe('\u0421\u0441\u044B\u043B\u043A\u0430'),
		contactId: z.coerce
			.number()
			.min(1)
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430',
			),
	}),
) as z.ZodType<GetContactSocialNetworksResponse>;
