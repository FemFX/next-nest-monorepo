import { z } from 'zod';
import type { UpdateUserDto } from '../types/UpdateUserDto';
import { roleSchema } from './roleSchema';

/**
 * @description Схема для обновления пользователя
 */
export const updateUserDtoSchema = z
	.object({
		displayName: z.coerce
			.string()
			.min(2)
			.max(255)
			.describe(
				'\u0418\u043C\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.optional(),
		role: z.lazy(() => roleSchema).optional(),
		email: z.coerce
			.string()
			.email()
			.describe(
				'\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u043D\u0430\u044F \u043F\u043E\u0447\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.optional(),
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
		contactId: z.coerce
			.number()
			.describe(
				'\u0418\u0434\u0435\u043D\u0442\u0438\u0444\u0438\u043A\u0430\u0442\u043E\u0440 \u043A\u043E\u043D\u0442\u0430\u043A\u0442\u0430 \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.nullable()
			.nullish(),
		password: z.coerce
			.string()
			.min(8)
			.max(255)
			.describe(
				'\u041F\u0430\u0440\u043E\u043B\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.optional(),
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
	})
	.describe(
		'\u0421\u0445\u0435\u043C\u0430 \u0434\u043B\u044F \u043E\u0431\u043D\u043E\u0432\u043B\u0435\u043D\u0438\u044F \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
	) as z.ZodType<UpdateUserDto>;
