export type GetWorkActItemsResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Сумма
	 * @type number
	 */
	amount: number;
	comment: string | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workActId: number;
	/**
	 * @type string
	 */
	title: string;
}[];
