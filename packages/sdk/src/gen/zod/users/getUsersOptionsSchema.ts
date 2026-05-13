import { z } from 'zod';
import { optionsItemEntitySchema } from '../optionsItemEntitySchema';
import { roleSchema } from '../roleSchema';

export const getUsersOptionsQueryParamsSchema = z
	.object({
		role: z.lazy(() => roleSchema).optional(),
		projectId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043F\u0440\u043E\u0435\u043A\u0442\u0430',
			)
			.optional(),
		excludeIDs: z
			.array(z.coerce.number())
			.describe(
				'\u041C\u0430\u0441\u0441\u0438\u0432 \u0438\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440\u043E\u0432 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u0435\u0439 \u0434\u043B\u044F \u0438\u0441\u043A\u043B\u044E\u0447\u0435\u043D\u0438\u044F',
			)
			.optional(),
		excludeMe: z
			.boolean()
			.describe(
				'\u0418\u0441\u043A\u043B\u044E\u0447\u0438\u0442\u044C \u0442\u0435\u043A\u0443\u0449\u0435\u0433\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0438\u0437 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432',
			)
			.optional(),
	})
	.optional();

export const getUsersOptions200Schema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);

export const getUsersOptionsQueryResponseSchema = z.array(
	z.lazy(() => optionsItemEntitySchema),
);
