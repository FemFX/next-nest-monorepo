export type CreateProjectResourceDto = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
	comment?: string | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	unitMeasureId: number;
	/**
	 * @type boolean | undefined
	 */
	isInteger?: boolean;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	supplierId?: number;
	/**
	 * @type number | undefined
	 */
	volume?: number;
	/**
	 * @type number | undefined
	 */
	unitPrice?: number;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isOverhead?: boolean;
	/**
	 * @default false
	 * @type boolean | undefined
	 */
	isCanceled?: boolean;
};
