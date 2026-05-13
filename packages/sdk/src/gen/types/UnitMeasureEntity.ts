export type UnitMeasureEntity = {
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
	 * @description Флаг архивирования
	 * @type boolean
	 */
	isArchived: boolean;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	/**
	 * @description Краткое название
	 * @type string
	 */
	alias: string;
};
