/**
 * @description Юридическое лицо
 */
export type CompanyLegalEntity = {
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
	 * @description Название юридического лица
	 * @type string
	 */
	title: string;
	/**
	 * @description Описание
	 * @type string
	 */
	description?: string | null;
	/**
	 * @description Полное название
	 * @type string
	 */
	fullName?: string | null;
	/**
	 * @description Краткое название
	 * @type string
	 */
	shortName?: string | null;
	/**
	 * @description ИНН
	 * @type string
	 */
	inn: string;
	/**
	 * @description КПП
	 * @type string
	 */
	kpp?: string | null;
	/**
	 * @description Электронная почта
	 * @type string, email
	 */
	email?: string | null;
	/**
	 * @description Телефон
	 * @type string
	 */
	phone?: string | null;
	/**
	 * @description Веб-сайт
	 * @type string, uri
	 */
	website?: string | null;
	/**
	 * @description Юридический адрес
	 * @type string
	 */
	legalAddress?: string | null;
	/**
	 * @description Почтовый адрес
	 * @type string
	 */
	postalAddress?: string | null;
	/**
	 * @description Фактический адрес
	 * @type string
	 */
	actualAddress?: string | null;
	/**
	 * @description Имя подписанта
	 * @type string
	 */
	directorName?: string | null;
	/**
	 * @description Фамилия подписанта
	 * @type string
	 */
	directorSurname?: string | null;
	/**
	 * @description Отчество подписанта
	 * @type string
	 */
	directorPatronymic?: string | null;
};
