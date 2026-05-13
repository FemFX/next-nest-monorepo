import type { SupplyRequestStatus } from './SupplyRequestStatus';

export type UpdateSupplyRequestDto = {
	/**
	 * @description Описание
	 * @type string | undefined
	 */
	content?: string;
	/**
	 * @type string | undefined
	 */
	status?: SupplyRequestStatus;
	acceptedAt?: (Date | Date | number | Date) | null;
	deliveryDate?: (Date | Date | number | Date) | null;
	deadline?: (Date | Date | number | Date) | null;
};
