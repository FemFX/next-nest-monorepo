import type { WorkActStatus } from './WorkActStatus';

export type CreateWorkActDto = {
	comment?: string | null;
	date?: (Date | Date | number | Date) | null;
	/**
	 * @type string
	 */
	status: WorkActStatus;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	subcontractorId?: number;
	/**
	 * @type array
	 */
	items: {
		/**
		 * @description Сумма
		 * @type number
		 */
		amount: number;
		/**
		 * @type string | undefined
		 */
		comment?: string;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		projectWorkId: number;
	}[];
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
