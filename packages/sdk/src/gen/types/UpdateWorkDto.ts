export type UpdateWorkDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	/**
	 * @description Базовая продолжительность (дни)
	 * @type number | undefined
	 */
	duration?: number;
	/**
	 * @description Цена за единицу
	 * @type number | undefined
	 */
	unitPrice?: number;
	/**
	 * @description Id единицы измерения из справочника
	 * @type number | undefined
	 */
	unitMeasureId?: number;
	/**
	 * @type array | undefined
	 */
	checklistItems?: string[];
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
