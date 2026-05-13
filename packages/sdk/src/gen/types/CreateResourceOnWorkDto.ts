export type CreateResourceOnWorkDto = {
	/**
	 * @description Объем ресурса, который необходимо заказать в рамках этой работы
	 * @type number | undefined
	 */
	volume?: number;
	/**
	 * @type boolean | undefined
	 */
	volumeFrozen?: boolean;
	/**
	 * @description Id ресурса
	 * @type number
	 */
	resourceId: number;
};
