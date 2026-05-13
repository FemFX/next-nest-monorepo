export type GetSupplyOrderItemsResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Объем ресурса
	 * @type number
	 */
	volume: number;
	/**
	 * @description Цена за ед
	 * @type number
	 */
	unitPrice: number;
	comment: string | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	supplyOrderId: number;
	/**
	 * @type string
	 */
	title: string;
}[];
