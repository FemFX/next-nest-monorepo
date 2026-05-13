export type UpdateProjectResourceDto = {
	comment?: string | null;
	/**
	 * @type number | undefined
	 */
	volume?: number;
	/**
	 * @type number | undefined
	 */
	unitPrice?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	unitMeasureId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	supplierId?: number;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isCanceled?: boolean;
	/**
	 * @type number | undefined
	 */
	actualPrice?: number;
	/**
	 * @description Заказанный объем ресурса
	 * @type number | undefined
	 */
	orderedVolume?: number;
};
