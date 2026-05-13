export type CreateSupplierOnResourceDto = {
	/**
	 * @type number | undefined
	 */
	unitPrice?: number;
	url?: string | null;
	/**
	 * @description Id поставщика
	 * @type number
	 */
	supplierId: number;
};
