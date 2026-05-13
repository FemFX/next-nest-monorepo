import { z } from 'zod';
import type { SignInDto } from '../types/SignInDto';

export const signInDtoSchema = z.object({
	email: z.coerce
		.string()
		.email()
		.describe(
			'Email \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430',
		),
	password: z.coerce
		.string()
		.min(1)
		.max(255)
		.describe(
			'\u041F\u0430\u0440\u043E\u043B\u044C \u043F\u043E\u043B\u044C\u0437\u043E\u0432\u0430\u0442\u0435\u043B\u044F \u0434\u043B\u044F \u0432\u0445\u043E\u0434\u0430',
		),
}) as z.ZodType<SignInDto>;
