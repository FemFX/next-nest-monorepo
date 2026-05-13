import { PlatformType, Prisma } from '@prisma/client';
import { Static, Type } from '@sinclair/typebox';
import { Nullable } from 'nestjs-typebox';
import { t } from 'src/libs/typebox';
import {
	SessionUserEntitySchema,
	mapSessionUser,
	sessionUserSelect,
} from './session-user.entity';

export const sessionInclude = {
	user: {
		select: sessionUserSelect,
	},
} satisfies Prisma.SessionInclude;

export type SessionEntityProps = Prisma.SessionGetPayload<{
	include: typeof sessionInclude;
}>;

export const SessionEntitySchema = Type.Object({
	id: Type.String({
		description: 'Уникальный идентификатор сессии',
		examples: ['123e4567-e89b-12d3-a456-426614174000'],
	}),
	expiresAt: t.Date({
		format: 'date-time',
		description: 'Дата и время истечения сессии',
	}),
	userAgent: Nullable(
		Type.String({
			description: 'User Agent устройства',
			examples: [
				'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
			],
		}),
	),
	fresh: Type.Boolean({
		description:
			'Указывает, что срок действия сессии был продлен, требуется обновить cookie',
	}),
	ip: Nullable(
		Type.String({
			format: 'ipv4',
			description: 'IP-адрес клиента',
			examples: ['192.168.0.1'],
		}),
	),
	country: Nullable(
		Type.String({
			description: 'Страна клиента',
			examples: ['Россия'],
		}),
	),
	city: Nullable(
		Type.String({
			description: 'Город клиента',
			examples: ['Москва'],
		}),
	),
	platform: Type.String({
		description: 'Платформа клиента (iOS, Android, или browser)',
		examples: ['browser'],
	}),
	isMobile: Type.Boolean({
		description: 'Указывает, является ли устройство мобильным',
	}),
	browser: Nullable(
		Type.Object({
			name: Type.Optional(
				Type.String({
					description: 'Название браузера',
					examples: ['Chrome'],
				}),
			),
			version: Type.Optional(
				Type.String({
					description: 'Версия браузера',
					examples: ['128.0.6613.114'],
				}),
			),
			major: Type.Optional(
				Type.String({
					description: 'Мажорная версия браузера',
					examples: ['128'],
				}),
			),
			type: Type.Optional(
				Type.String({
					description: 'Тип браузера',
					examples: ['fetcher'],
				}),
			),
		}),
	),
	device: Nullable(
		Type.Object({
			model: Type.Optional(
				Type.String({
					description: 'Модель устройства',
					examples: ['Macintosh'],
				}),
			),
			type: Type.Optional(
				Type.String({
					description: 'Тип устройства',
					examples: ['desktop'],
				}),
			),
			vendor: Type.Optional(
				Type.String({
					description: 'Производитель устройства',
					examples: ['Apple'],
				}),
			),
		}),
	),
	engine: Nullable(
		Type.Object({
			name: Type.Optional(
				Type.String({
					description: 'Название движка браузера',
					examples: ['Blink'],
				}),
			),
			version: Type.Optional(
				Type.String({
					description: 'Версия движка браузера',
					examples: ['537.36'],
				}),
			),
		}),
	),
	os: Nullable(
		Type.Object({
			name: Type.Optional(
				Type.String({
					description: 'Название операционной системы',
					examples: ['macOS'],
				}),
			),
			version: Type.Optional(
				Type.String({
					description: 'Версия операционной системы',
					examples: ['14.4.1'],
				}),
			),
		}),
	),
	cpu: Nullable(
		Type.Object({
			architecture: Type.Optional(
				Type.String({
					description: 'Архитектура процессора',
					examples: ['arm64'],
				}),
			),
		}),
	),
	userId: Type.Number({
		description: 'ID пользователя, связанного с сессией',
	}),
	user: SessionUserEntitySchema,
	lastActivityAt: t.Date({
		format: 'date-time',
		description: 'Дата и время последней активности',
	}),
	createdAt: t.Date({
		format: 'date-time',
		description: 'Дата и время создания сессии',
	}),
});

export function mapSession({
	user,
	...props
}: SessionEntityProps & {
	fresh: boolean;
}): typeof SessionEntitySchema.static {
	return {
		...props,
		user: mapSessionUser(user),
		isMobile:
			props.platform === PlatformType.Android ||
			props.platform === PlatformType.iOS,
	};
}

export type SessionEntity = Static<typeof SessionEntitySchema>;
