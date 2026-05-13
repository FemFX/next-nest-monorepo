import { Type } from '@sinclair/typebox';

export const SignInDto = Type.Object({
	email: Type.String({
		format: 'email',
		description: 'Email пользователя для входа',
	}),
	password: Type.String({
		minLength: 1,
		maxLength: 255,
		description: 'Пароль пользователя для входа',
	}),
});
