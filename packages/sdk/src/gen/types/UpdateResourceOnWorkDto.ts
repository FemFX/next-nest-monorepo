export type UpdateResourceOnWorkDto = {
	/**
	 * @description Объем ресурса, который необходимо заказать в рамках этой работы
	 * @type number | undefined
	 */
	volume?: number;
	/**
	 * @type boolean | undefined
	 */
	volumeFrozen?: boolean;
};
