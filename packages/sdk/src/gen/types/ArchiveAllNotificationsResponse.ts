export type ArchiveAllNotificationsResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Заголовок
	 * @type string
	 */
	title: string;
	/**
	 * @description Содержание
	 * @type string
	 */
	content: string;
	/**
	 * @description Прочитано?
	 * @type boolean
	 */
	isRead: boolean;
	/**
	 * @description Архивировано?
	 * @type boolean
	 */
	isArchived: boolean;
	/**
	 * @description Дата создания
	 */
	readonly date: Date | Date | number | Date;
}[];
