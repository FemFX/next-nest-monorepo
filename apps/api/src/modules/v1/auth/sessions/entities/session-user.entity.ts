import { Prisma, Role } from '@prisma/client';
import { Static, Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';

export const sessionUserSelect = {
	id: true,
	displayName: true,
	role: true,
	phone: true,
	email: true,
	isRestricted: true,
	isBanned: true,
	password: true,
	telegramChatId: true,
	avatarId: true,
} satisfies Prisma.UserSelect;

export type SessionUserEntityProps = Prisma.UserGetPayload<{
	select: typeof sessionUserSelect;
}>;

export const SessionUserEntitySchema = Type.Object({
	id: Type.Number({ description: 'Уникальный идентификатор пользователя' }),
	role: t.Reference<Role>('Role'),
	avatarId: Nullable(Type.String({ description: 'Id аватара пользователя' })),
	telegramId: Nullable(
		Type.String({ description: 'Telegram ID пользователя' }),
	),
	displayName: Type.String({
		description: 'Отображаемое имя пользователя',
		examples: ['Иванов Иван Иванович'],
	}),
	email: Type.String({
		format: 'email',
		description: 'Электронная почта пользователя',
	}),
	phone: Nullable(Type.String({ description: 'Номер телефона пользователя' })),
	isBanned: Type.Boolean({
		description: 'Указывает, заблокирован ли пользователь',
	}),
	isRestricted: Type.Boolean({
		description: 'Указывает, временно ограничен ли пользователь',
	}),
	isAdmin: Type.Boolean({
		description: 'Указывает, является ли пользователь администратором',
	}),
	hasPassword: Type.Boolean({
		description: 'Указывает, имеет ли пользователь пароль',
	}),
});

export function mapSessionUser(
	user: SessionUserEntityProps,
): SessionUserEntity {
	return {
		...user,
		telegramId: user.telegramChatId,
		isAdmin: user.role === 'Admin' || user.role === 'Owner',
		hasPassword: !!user.password,
	};
}

export type SessionUserEntity = Static<typeof SessionUserEntitySchema>;
