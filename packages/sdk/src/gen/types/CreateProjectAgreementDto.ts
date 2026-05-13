export type CreateProjectAgreementDto = {
	/**
	 * @description Номер дополнительного соглашения
	 * @type string
	 */
	number: string;
	/**
	 * @description Название дополнительного соглашения
	 * @type string
	 */
	title: string;
	/**
	 * @description Текст документа
	 * @type string
	 */
	documentText: string;
	/**
	 * @description Изменение срока в днях
	 * @type number | undefined
	 */
	durationChange?: number;
	/**
	 * @description Изменение суммы
	 * @type number | undefined
	 */
	amountChange?: number;
	signedDate?: (Date | Date | number | Date) | null;
	/**
	 * @type array | undefined
	 */
	payments?: {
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
	/**
	 * @type array | undefined
	 */
	changedItems?: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		lineId: number;
		/**
		 * @type string
		 */
		value: string;
	}[];
	/**
	 * @type array | undefined
	 */
	newItems?: {
		/**
		 * @type string
		 */
		value: string;
	}[];
	/**
	 * @type boolean | undefined
	 */
	isSigned?: boolean;
};
