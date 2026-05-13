export type GetLabelsOnArchitecturalProjectResponse = {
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
	 * @description Уникальное название метки
	 * @type string
	 */
	title: string;
	/**
	 * @description Цвет метки в формате HEX
	 * @type string
	 */
	color: string;
	/**
	 * @description Системная метка?
	 * @type boolean
	 */
	readonly isSystem: boolean;
}[];
