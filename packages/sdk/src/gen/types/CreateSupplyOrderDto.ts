import type { SupplyOrderStatus } from './SupplyOrderStatus';

export type CreateSupplyOrderDto = {
	/**
	 * @description Название
	 * @type string
	 */
	readonly title: string;
	/**
	 * @type string
	 */
	status: SupplyOrderStatus;
	productionStartDate?: (Date | Date | number | Date) | null;
	productionEndDate?: (Date | Date | number | Date) | null;
	supplierId?: number | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
	deliveryDate?: (Date | Date | number | Date) | null;
	/**
	 * @type string | undefined
	 */
	comment?: string;
	payUntilDate?: (Date | Date | number | Date) | null;
	deliverUntilDate?: (Date | Date | number | Date) | null;
	/**
	 * @type array
	 */
	resourceRequests: {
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
	}[];
	/**
	 * @type array | undefined
	 */
	planPayments?: {
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Комментарий
		 */
		description?: null | string;
		/**
		 * @description Тип транзакции (income/outcome)
		 */
		type: string | string;
		/**
		 * @description Плановая дата в формате ISO 8601
		 */
		date?: null | Date;
		/**
		 * @description Плановая сумма
		 * @type number
		 */
		amount: number;
		/**
		 * @description Уникальный идентификатор
		 */
		projectId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		architecturalProjectId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		projectAgreementId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		supplyOrderId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		projectContractId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		architecturalProjectContractId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		workActId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		counterpartyId?: null | number;
		/**
		 * @description Уникальный идентификатор
		 */
		accountId?: null | number;
		/**
		 * @description Вложения
		 * @type array | undefined
		 */
		attachments?: {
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
	}[];
};
