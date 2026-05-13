import type { SupplyOrderStatus } from './SupplyOrderStatus';

export type UpdateSupplyOrderDto = {
	/**
	 * @description Название
	 * @type string | undefined
	 */
	readonly title?: string;
	/**
	 * @type string | undefined
	 */
	status?: SupplyOrderStatus;
	deliverUntilDate?: (Date | Date | number | Date) | null;
	payUntilDate?: (Date | Date | number | Date) | null;
	productionStartDate?: (Date | Date | number | Date) | null;
	productionEndDate?: (Date | Date | number | Date) | null;
	deliveryDate?: (Date | Date | number | Date) | null;
	/**
	 * @type string | undefined
	 */
	comment?: string;
	supplierId?: number | null;
};
