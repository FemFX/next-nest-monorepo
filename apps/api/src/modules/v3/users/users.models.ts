import { createZodDto } from '@anatine/zod-nestjs';
import { Role } from '@prisma/client';
import { getValues } from 'src/v3/lib/enum';
import { z } from 'src/v3/lib/z';
import { BaseSchema } from 'src/v3/schemas/base';

export const UserSchema = BaseSchema.extend({
	displayName: z
		.string()
		.min(2, 'Минимальная длина имени — 2 символа')
		.max(255, 'Максимальная длина имени — 255 символов')
		.describe('Имя пользователя')
		.openapi({
			examples: ['Иванов Иван Иванович'],
		}),
	role: z.enum(getValues(Role)).describe('Роль пользователя в системе'),
	email: z
		.string()
		.email('Неверный формат электронной почты')
		.describe('Электронная почта пользователя')
		.openapi({
			format: 'email',
			examples: ['user@example.com'],
		}),
	phone: z.string().nullish().describe('Номер телефона'),
	avatarId: z.string().nullish().describe('Идентификатор аватара пользователя'),
	isBanned: z.boolean().default(false).describe('Заблокирован ли пользователь'),
	isRestricted: z
		.boolean()
		.default(false)
		.describe('Временно ограничен ли пользователь'),
	contactId: z
		.number()
		.nullish()
		.describe('Идентификатор контакта пользователя'),
	lastSignInAt: z
		.date()
		.nullable()
		.readonly()
		.describe('Дата последней авторизации')
		.openapi({
			type: 'string',
			format: 'date-time',
		}),
})
	.describe('Пользователь')
	.openapi({
		properties: {
			role: {
				$ref: '#/components/schemas/Role',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class UserEntity extends createZodDto(UserSchema) {}

export const CreateUserSchema = UserSchema.pick({
	displayName: true,
	role: true,
	email: true,
	phone: true,
	avatarId: true,
	contactId: true,
})
	.extend({
		// TODO @IsStrongPassword()
		password: z
			.string()
			.min(8, 'Пароль должен содержать минимум 8 символов')
			.max(255, 'Пароль не может быть длиннее 255 символов')
			.describe('Пароль пользователя'),
	})
	.describe('Схема для создания нового пользователя')
	.openapi({
		properties: {
			role: {
				$ref: '#/components/schemas/Role',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class CreateUserDto extends createZodDto(CreateUserSchema) {}

export const UpdateUserSchema = CreateUserSchema.merge(
	UserSchema.pick({
		isBanned: true,
		isRestricted: true,
	}),
)
	.partial()
	.describe('Схема для обновления пользователя')
	.openapi({
		properties: {
			role: {
				$ref: '#/components/schemas/Role',
				type: undefined,
				enum: undefined,
				description: undefined,
			},
		},
	});

export class UpdateUserDto extends createZodDto(UpdateUserSchema) {}

export const ChangePasswordSchema = z
	.object({
		password: z
			.string()
			.min(8, 'Текущий пароль должен содержать минимум 8 символов')
			.max(255, 'Пароль не может быть длиннее 255 символов')
			.describe('Текущий пароль пользователя'),
		// TODO @IsStrongPassword()
		newPassword: z
			.string()
			.min(8, 'Новый пароль должен содержать минимум 8 символов')
			.max(255, 'Пароль не может быть длиннее 255 символов')
			.optional()
			.describe('Новый пароль пользователя'),
	})
	.describe('Схема для смены пароля');

export class ChangePasswordDto extends createZodDto(ChangePasswordSchema) {}
