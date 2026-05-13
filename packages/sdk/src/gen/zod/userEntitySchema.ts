import { z } from 'zod';
import type { UserEntity } from '../types/UserEntity';
import { roleSchema } from './roleSchema';

/**
 * @description Пользователь
 */
export const userEntitySchema = z
	.object({
		id: z.coerce
			.number()
			.int()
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
		displayName: z.coerce
			.string()
			.min(2)
			.max(255)
			.describe(
				'\u0418\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			),
		role: z.lazy(() => roleSchema),
		email: z.coerce
			.string()
			.email()
			.describe(
				'\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			),
		phone: z.coerce
			.string()
			.describe(
				'\u041D\u043E\u043C\u0435\u0440 \u0442\u0435\u043B\u0435\u0444\u043E\u043D\u0430',
			)
			.nullable()
			.nullish(),
		avatarId: z.coerce
			.string()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u0430\u0432\u0430\u0442\u0430\u0440\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.nullable()
			.nullish(),
		isBanned: z
			.boolean()
			.default(false)
			.describe(
				'\u0417\u0430\u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u0430\u043D \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
			)
			.optional(),
		isRestricted: z
			.boolean()
			.default(false)
			.describe(
				'\u0412\u0440\u0435\u043C\u0435\u043D\u043D\u043E \u043E\u0433\u0440\u0430\u043D\u0438\u0447\u0435\u043D \u043B\u0438 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
			)
			.optional(),
		contactId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.nullable()
			.nullish(),
		lastSignInAt: z.coerce
			.date()
			.describe(
				'\u0414\u0430\u0442\u0430 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0435\u0439 \u0430\u0432\u0442\u043E\u0440\u0438\u0437\u0430\u0446\u0438\u0438',
			)
			.nullable(),
	})
	.describe(
		'\u041F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044C',
	) as z.ZodType<UserEntity>;
