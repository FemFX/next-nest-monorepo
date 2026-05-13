import type { SupplyRequestStatus } from './SupplyRequestStatus';

export type CreateSupplyRequestDto = {
	/**
	 * @description Описание
	 * @type string
	 */
	content: string;
	/**
	 * @type string
	 */
	status: SupplyRequestStatus;
	acceptedAt?: (Date | Date | number | Date) | null;
	deliveryDate?: (Date | Date | number | Date) | null;
	deadline?: (Date | Date | number | Date) | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
	/**
	 * @type array
	 */
	attachments: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Id объекта в хранилище
		 * @type string
		 */
		objectId: string;
	}[];
};
