import type { Role } from './Role';

/**
 * @description Пользователь
 */
export type UserEntity = {
	/**
	 * @description Уникальный идентификатор
	 * @type integer
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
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
	/**
	 * @description Идентификатор контакта пользователя
	 * @type number
	 */
	contactId?: number | null;
	/**
	 * @description Дата последней авторизации
	 * @type string, date-time
	 */
	lastSignInAt: Date | null;
};
