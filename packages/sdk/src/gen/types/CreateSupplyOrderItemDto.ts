export type CreateSupplyOrderItemDto = {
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
	/**
	 * @type string | undefined
	 */
	comment?: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectResourceId: number;
};
