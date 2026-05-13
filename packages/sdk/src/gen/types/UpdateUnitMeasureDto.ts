export type UpdateUnitMeasureDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	/**
	 * @description Краткое название
	 * @type string | undefined
	 */
	alias?: string;
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
