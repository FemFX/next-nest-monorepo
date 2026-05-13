export type CreateWorkDto = {
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	description: string | null;
	/**
	 * @description Базовая продолжительность (дни)
	 * @type number
	 */
	duration: number;
	/**
	 * @description Цена за единицу
	 * @type number
	 */
	unitPrice: number;
	/**
	 * @description Id единицы измерения из справочника
	 * @type number
	 */
	unitMeasureId: number;
};
