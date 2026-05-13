import { OAuthAccount, OAuthProvider } from '@prisma/client';
import { Type } from '@sinclair/typebox';
import { idType, t } from 'src/libs/typebox';

export const OAuthAccountEntity = Type.Object({
	providerId: t.Reference<OAuthProvider>('OAuthProvider'),
	providerUserId: Type.String({
		description: 'Уникальный идентификатор пользователя у провайдера',
	}),
	email: Type.Optional(
		Type.String({
			format: 'email',
			description: 'Электронная почта пользователя (если доступна)',
		}),
	),
	userId: idType({
		title: 'Идентификатор пользователя в системе',
		description: 'Идентификатор пользователя в системе',
	}),
});

export function mapOAuthAccount(
	props: OAuthAccount,
): typeof OAuthAccountEntity.static {
	return {
		...props,
		email:
			props.payload.default_email ?? props.payload.emails?.[0] ?? undefined,
	};
}
