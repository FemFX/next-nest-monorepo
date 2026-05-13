import type { OAuthProvider } from './OAuthProvider';

export type OAuthAccountEntity = {
	/**
	 * @type string
	 */
	providerId: OAuthProvider;
	/**
	 * @description Уникальный идентификатор пользователя у провайдера
	 * @type string
	 */
	providerUserId: string;
	/**
	 * @description Электронная почта пользователя (если доступна)
	 * @type string | undefined, email
	 */
	email?: string;
	/**
	 * @description Идентификатор пользователя в системе
	 * @type number
	 */
	userId: number;
};
