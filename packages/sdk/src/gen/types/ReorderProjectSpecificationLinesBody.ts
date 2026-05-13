export type ReorderProjectSpecificationLinesBody = {
	/**
	 * @description Id
	 * @type number | undefined
	 */
	lineId?: number;
	/**
	 * @description Id
	 * @type number | undefined
	 */
	sectionId?: number;
	/**
	 * @description Сортировка
	 * @type number
	 */
	order: number;
}[];
