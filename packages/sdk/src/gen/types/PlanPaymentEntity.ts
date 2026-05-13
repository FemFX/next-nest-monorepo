import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { PlanPaymentType } from './PlanPaymentType';
import type { TransactionCategory } from './TransactionCategory';
import type { TransactionKind } from './TransactionKind';
import type { TransactionType } from './TransactionType';

/**
 * @description Плановый платеж
 */
export type PlanPaymentEntity = {
	/**
	 * @description Уникальный идентификатор
	 * @type integer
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
	 * @type string
	 */
	description?: string | null;
	/**
	 * @type string
	 */
	type: PlanPaymentType;
	/**
	 * @description Плановая дата в формате ISO 8601
	 * @type string, date-time
	 */
	date?: Date | null;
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
	 * @description Идентификатор проекта
	 * @type integer
	 */
	projectId?: number | null;
	/**
	 * @description Идентификатор архитектурного проекта
	 * @type integer
	 */
	architecturalProjectId?: number | null;
	/**
	 * @description Идентификатор доп соглашения
	 * @type integer
	 */
	projectAgreementId?: number | null;
	/**
	 * @description Идентификатор заказа
	 * @type integer
	 */
	supplyOrderId?: number | null;
	/**
	 * @description Идентификатор договора проекта
	 * @type integer
	 */
	projectContractId?: number | null;
	/**
	 * @description Идентификатор договора архитектурного проекта
	 * @type integer
	 */
	architecturalProjectContractId?: number | null;
	/**
	 * @description Идентификатор акта работ
	 * @type integer
	 */
	workActId?: number | null;
	/**
	 * @description Идентификатор контрагента
	 * @type integer
	 */
	counterpartyId?: number | null;
	/**
	 * @description Контрагент
	 * @type object
	 */
	counterparty?: {
		/**
		 * @description Уникальный идентификатор
		 * @type integer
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
		 * @type string
		 */
		type: CounterpartyType;
		categories: CounterpartyCategory[];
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
		passportIssueDate: (string | string | number | Date) | null;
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
	} | null;
	/**
	 * @description Идентификатор счета
	 * @type integer
	 */
	accountId?: number | null;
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
		 * @type integer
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
		 * @type integer
		 */
		transactionId: number;
		/**
		 * @description Идентификатор статьи учета
		 * @type integer
		 */
		articleId?: number | null;
		/**
		 * @description Финансовая статья
		 * @type object
		 */
		article?: {
			/**
			 * @description Уникальный идентификатор
			 * @type integer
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
			 * @type string
			 */
			type: TransactionType;
			/**
			 * @type string
			 */
			kind: TransactionKind;
			/**
			 * @type string
			 */
			category: TransactionCategory;
			/**
			 * @description Название
			 * @type string
			 */
			title: string;
			/**
			 * @description Описание
			 * @type string
			 */
			description?: string | null;
			/**
			 * @description Порядок сортировки
			 * @type number
			 */
			order: number;
			/**
			 * @description Id родителя
			 * @type integer
			 */
			parentId?: number | null;
		} | null;
		/**
		 * @description Идентификатор проекта
		 * @type integer
		 */
		projectId?: number | null;
		/**
		 * @description Идентификатор архитектурного проекта
		 * @type integer
		 */
		architecturalProjectId?: number | null;
		/**
		 * @description Название связи
		 * @type string
		 */
		entityTitle?: string | null;
		/**
		 * @description Идентификатор планового платежа
		 * @type integer
		 */
		planPaymentId?: number | null;
		/**
		 * @description Идентификатор этапа оплаты
		 * @type integer
		 */
		paymentStageId?: number | null;
		/**
		 * @description Идентификатор этапа проекта
		 * @type integer
		 */
		projectStageId?: number | null;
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
};
