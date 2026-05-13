import type { Role } from './Role';

export type SessionUserEntity = {
	/**
	 * @description Уникальный идентификатор пользователя
	 * @type number
	 */
	id: number;
	/**
	 * @type string
	 */
	role: Role;
	avatarId?: string | null;
	telegramId?: string | null;
	/**
	 * @description Отображаемое имя пользователя
	 * @type string
	 */
	displayName: string;
	/**
	 * @description Электронная почта пользователя
	 * @type string, email
	 */
	email: string;
	phone?: string | null;
	/**
	 * @description Указывает, заблокирован ли пользователь
	 * @type boolean
	 */
	isBanned: boolean;
	/**
	 * @description Указывает, временно ограничен ли пользователь
	 * @type boolean
	 */
	isRestricted: boolean;
	/**
	 * @description Указывает, является ли пользователь администратором
	 * @type boolean
	 */
	isAdmin: boolean;
	/**
	 * @description Указывает, имеет ли пользователь пароль
	 * @type boolean
	 */
	hasPassword: boolean;
};
