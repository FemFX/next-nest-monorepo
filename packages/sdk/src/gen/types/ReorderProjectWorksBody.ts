export type ReorderProjectWorksBody = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
	/**
	 * @type number
	 */
	order: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
}[];
