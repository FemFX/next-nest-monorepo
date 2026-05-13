import { z } from 'zod';
import type { ChangePasswordDto } from '../types/ChangePasswordDto';

/**
 * @description Схема для смены пароля
 */
export const changePasswordDtoSchema = z
	.object({
		password: z.coerce
			.string()
			.min(8)
			.max(255)
			.describe(
				'\u0422\u0435\u043A\u0443\u0449\u0438\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			),
		newPassword: z.coerce
			.string()
			.min(8)
			.max(255)
			.describe(
				'\u041D\u043E\u0432\u044B\u0439 \u043F\u0430\u0440\u043E\u043B\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F',
			)
			.optional(),
	})
	.describe(
		'\u0421\u0445\u0435\u043C\u0430 \u0434\u043B\u044F \u0441\u043C\u0435\u043D\u044B \u043F\u0430\u0440\u043E\u043B\u044F',
	) as z.ZodType<ChangePasswordDto>;
