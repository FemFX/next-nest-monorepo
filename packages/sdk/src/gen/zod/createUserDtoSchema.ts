import { z } from 'zod';
import type { CreateUserDto } from '../types/CreateUserDto';
import { roleSchema } from './roleSchema';

/**
 * @description Схема для создания нового пользователя
 */
export const createUserDtoSchema = z
	.object({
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
			),
	})
	.describe(
		'\u0421\u0445\u0435\u043C\u0430 \u0434\u043B\u044F \u0441\u043E\u0437\u0434\u0430\u043D\u0438\u044F \u043D\u043E\u0432\u043E\u0433\u043E \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
	) as z.ZodType<CreateUserDto>;
