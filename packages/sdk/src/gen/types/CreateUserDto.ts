import type { Role } from './Role';

/**
 * @description Схема для создания нового пользователя
 */
export type CreateUserDto = {
	/**
	 * @description Имя пользователя
	 * @type string
	 */
	displayName: string;
	/**
	 * @type string
	 */
	role: Role;
	/**
	 * @description Электронная почта пользователя
	 * @type string, email
	 */
	email: string;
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
	 * @type string
	 */
	password: string;
};
