export type UpdateProjectLabelDto = {
	/**
	 * @description Уникальное название метки
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Цвет метки в формате HEX
	 * @type string | undefined
	 */
	color?: string;
};
