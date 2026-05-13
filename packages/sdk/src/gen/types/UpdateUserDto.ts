import type { Role } from './Role';

/**
 * @description Схема для обновления пользователя
 */
export type UpdateUserDto = {
	/**
	 * @description Имя пользователя
	 * @type string | undefined
	 */
	displayName?: string;
	/**
	 * @type string | undefined
	 */
	role?: Role;
	/**
	 * @description Электронная почта пользователя
	 * @type string | undefined, email
	 */
	email?: string;
	/**
	 * @description Номер телефона
	 * @type string
	 */
	phone?: string | null;
	/**
	 * @description Идентификатор аватара пользователя
	 * @type string
	 */
	avatarId?: string | null;
	/**
	 * @description Идентификатор контакта пользователя
	 * @type number
	 */
	contactId?: number | null;
	/**
	 * @description Пароль пользователя
	 * @type string | undefined
	 */
	password?: string;
	/**
	 * @description Заблокирован ли пользователь
	 * @default false
	 * @type boolean | undefined
	 */
	isBanned?: boolean;
	/**
	 * @description Временно ограничен ли пользователь
	 * @default false
	 * @type boolean | undefined
	 */
	isRestricted?: boolean;
};
