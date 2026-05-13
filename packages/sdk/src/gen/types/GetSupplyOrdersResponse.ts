import type { SupplyOrderStatus } from './SupplyOrderStatus';

export type GetSupplyOrdersResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @description Дата создания
	 * @type string, date-time
	 */
	createdAt: Date;
	/**
	 * @description Дата последнего обновления
	 * @type string, date-time
	 */
	updatedAt: Date;
	/**
	 * @description Название
	 * @type string
	 */
	readonly title: string;
	comment?: string | null;
	/**
	 * @type string
	 */
	status: SupplyOrderStatus;
	deliveryDate?: (Date | Date | number | Date) | null;
	productionStartDate?: (Date | Date | number | Date) | null;
	productionEndDate?: (Date | Date | number | Date) | null;
	supplierId?: number | null;
	/**
	 * @type string | undefined
	 */
	supplierTitle?: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
	/**
	 * @type string | undefined
	 */
	projectTitle?: string;
	/**
	 * @type array
	 */
	items: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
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
		comment: string | null;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		supplyOrderId: number;
		/**
		 * @type string
		 */
		title: string;
	}[];
	/**
	 * @type array
	 */
	planPayments: {
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		id: number;
		/**
		 * @description Дата создания
		 * @type string, date-time
		 */
		createdAt: Date;
		/**
		 * @description Дата последнего обновления
		 * @type string, date-time
		 */
		updatedAt: Date;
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
		 * @description Оплачен?
		 * @type boolean
		 */
		isPaid: boolean;
		/**
		 * @description Оплаченная сумма
		 * @type number
		 */
		paidAmount: number;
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
		 * @description Контрагент
		 */
		counterparty?: null | {
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			id: number;
			/**
			 * @description Дата создания
			 * @type string, date-time
			 */
			createdAt: Date;
			/**
			 * @description Дата последнего обновления
			 * @type string, date-time
			 */
			updatedAt: Date;
			/**
			 * @description Тип контрагента
			 */
			type: string | string | string;
			/**
			 * @description Категории контрагента
			 * @type array
			 */
			categories: (string | string | string | string | string)[];
			/**
			 * @description Уникальное название контрагента
			 * @type string
			 */
			title: string;
			inn: string | null;
			notes: string | null;
			fullName: string | null;
			shortName: string | null;
			kpp: string | null;
			ogrn: string | null;
			okpo: string | null;
			name: string | null;
			surname: string | null;
			patronymic: string | null;
			passportSeries: string | null;
			passportNumber: string | null;
			passportIssueDate: (Date | string | number | Date) | null;
			passportIssuedBy: string | null;
			passportDepartmentCode: string | null;
			email: string | null;
			phone: string | null;
			website: string | null;
			legalAddress: string | null;
			postalAddress: string | null;
			actualAddress: string | null;
			/**
			 * @description Указывает, заархивирован ли этот контрагент
			 * @type boolean
			 */
			isArchived: boolean;
		};
		/**
		 * @description Уникальный идентификатор
		 */
		accountId?: null | number;
		/**
		 * @description Проект
		 * @type string | undefined
		 */
		projectTitle?: string;
		/**
		 * @description Архитектурный проект
		 * @type string | undefined
		 */
		architecturalProjectTitle?: string;
		/**
		 * @description Счет
		 * @type string | undefined
		 */
		accountTitle?: string;
		/**
		 * @description Статья
		 * @type string | undefined
		 */
		articleTitle?: string;
		/**
		 * @description Акт работ
		 * @type string | undefined
		 */
		workActTitle?: string;
		/**
		 * @description Заказ
		 * @type string | undefined
		 */
		orderTitle?: string;
		/**
		 * @description Доп соглашение
		 * @type string | undefined
		 */
		projectAgreementTitle?: string;
		/**
		 * @description Список денежных потоков (ДДС)
		 * @type array
		 */
		cashFlows: {
			/**
			 * @description Уникальный идентификатор
			 * @type number
			 */
			id: number;
			/**
			 * @description Дата создания
			 * @type string, date-time
			 */
			createdAt: Date;
			/**
			 * @description Дата последнего обновления
			 * @type string, date-time
			 */
			updatedAt: Date;
			/**
			 * @description Сумма
			 * @type number
			 */
			amount: number;
			/**
			 * @description Комментарий
			 * @type string
			 */
			comment: string;
			/**
			 * @description Идентификатор транзакции
			 * @type number
			 */
			transactionId: number;
			/**
			 * @description Уникальный идентификатор
			 */
			articleId?: null | number;
			/**
			 * @description Финансовая статья
			 */
			article?: null | {
				/**
				 * @description Уникальный идентификатор
				 * @type number
				 */
				id: number;
				/**
				 * @description Дата создания
				 * @type string, date-time
				 */
				createdAt: Date;
				/**
				 * @description Дата последнего обновления
				 * @type string, date-time
				 */
				updatedAt: Date;
				/**
				 * @description Флаг архивирования
				 * @type boolean
				 */
				isArchived: boolean;
				/**
				 * @description Тип транзакции
				 */
				type: string | string | string;
				/**
				 * @description Вид деятельности
				 */
				kind: string | string | string;
				/**
				 * @description Категория транзакции
				 */
				category: string | string | string | string | string | string | string;
				/**
				 * @description Название
				 * @type string
				 */
				title: string;
				/**
				 * @description Описание
				 */
				description?: null | string;
				/**
				 * @description Порядок сортировки
				 * @type number
				 */
				order: number;
				/**
				 * @description Уникальный идентификатор
				 */
				parentId?: null | number;
			};
			/**
			 * @description Уникальный идентификатор
			 */
			projectId?: null | number;
			/**
			 * @description Уникальный идентификатор
			 */
			architecturalProjectId?: null | number;
			/**
			 * @description Название связи
			 */
			entityTitle?: null | string;
			/**
			 * @description Уникальный идентификатор
			 */
			planPaymentId?: null | number;
			/**
			 * @description Уникальный идентификатор
			 */
			paymentStageId?: null | number;
			/**
			 * @description Уникальный идентификатор
			 */
			projectStageId?: null | number;
			/**
			 * @description Название этапа оплаты
			 * @type string | undefined
			 */
			paymentStageTitle?: string;
			/**
			 * @description Название этапа проекта
			 * @type string | undefined
			 */
			projectStageTitle?: string;
			/**
			 * @description Название транзакции
			 * @type string
			 */
			transactionTitle: string;
			/**
			 * @description Примечание к транзакции
			 * @type string | undefined
			 */
			transactionComment?: string;
			/**
			 * @description Дата начисления в формате ISO 8601
			 * @type string, date-time
			 */
			accrualDate: Date;
		}[];
	}[];
}[];
