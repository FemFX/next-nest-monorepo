import type { SocialNetwork } from './SocialNetwork';

export type GetContactSocialNetworksResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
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
	 * @type string
	 */
	platform: SocialNetwork;
	/**
	 * @description Логин
	 * @type string
	 */
	username: string;
	/**
	 * @description Ссылка
	 * @type string
	 */
	readonly url: string;
	/**
	 * @description Идентификатор контакта
	 * @type number
	 */
	contactId: number;
}[];
