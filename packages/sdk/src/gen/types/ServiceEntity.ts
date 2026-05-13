export enum ServiceEntityType {
	Iframe = 'Iframe',
}
export type ServiceEntity = {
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
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Тип
	 * @type string
	 */
	type: ServiceEntityType;
	/**
	 * @type string
	 */
	payload: string;
	/**
	 * @description Секрет
	 * @type string
	 */
	secret: string;
	/**
	 * @description Время жизни в минутах
	 * @type number
	 */
	ttl: number;
};
