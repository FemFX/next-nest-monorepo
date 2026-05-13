import type { Role } from './Role';

export type GetSessionsResponse = {
	/**
	 * @description Уникальный идентификатор сессии
	 * @type string
	 */
	id: string;
	/**
	 * @description Дата и время истечения сессии
	 * @type unknown, date-time
	 */
	expiresAt: Date | Date | number | Date;
	userAgent?: string | null;
	/**
	 * @description Указывает, что срок действия сессии был продлен, требуется обновить cookie
	 * @type boolean
	 */
	fresh: boolean;
	ip?: string | null;
	country?: string | null;
	city?: string | null;
	/**
	 * @description Платформа клиента (iOS, Android, или browser)
	 * @type string
	 */
	platform: string;
	/**
	 * @description Указывает, является ли устройство мобильным
	 * @type boolean
	 */
	isMobile: boolean;
	browser?: {
		/**
		 * @description Название браузера
		 * @type string | undefined
		 */
		name?: string;
		/**
		 * @description Версия браузера
		 * @type string | undefined
		 */
		version?: string;
		/**
		 * @description Мажорная версия браузера
		 * @type string | undefined
		 */
		major?: string;
		/**
		 * @description Тип браузера
		 * @type string | undefined
		 */
		type?: string;
	} | null;
	device?: {
		/**
		 * @description Модель устройства
		 * @type string | undefined
		 */
		model?: string;
		/**
		 * @description Тип устройства
		 * @type string | undefined
		 */
		type?: string;
		/**
		 * @description Производитель устройства
		 * @type string | undefined
		 */
		vendor?: string;
	} | null;
	engine?: {
		/**
		 * @description Название движка браузера
		 * @type string | undefined
		 */
		name?: string;
		/**
		 * @description Версия движка браузера
		 * @type string | undefined
		 */
		version?: string;
	} | null;
	os?: {
		/**
		 * @description Название операционной системы
		 * @type string | undefined
		 */
		name?: string;
		/**
		 * @description Версия операционной системы
		 * @type string | undefined
		 */
		version?: string;
	} | null;
	cpu?: {
		/**
		 * @description Архитектура процессора
		 * @type string | undefined
		 */
		architecture?: string;
	} | null;
	/**
	 * @description ID пользователя, связанного с сессией
	 * @type number
	 */
	userId: number;
	/**
	 * @type object
	 */
	user: {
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
	/**
	 * @description Дата и время последней активности
	 * @type unknown, date-time
	 */
	lastActivityAt: Date | Date | number | Date;
	/**
	 * @description Дата и время создания сессии
	 * @type unknown, date-time
	 */
	createdAt: Date | Date | number | Date;
}[];
