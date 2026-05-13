import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { TransactionCategory } from './TransactionCategory';
import type { TransactionKind } from './TransactionKind';
import type { TransactionType } from './TransactionType';

export enum FromAccountType {
	Individual = 'Individual',
	Settlement = 'Settlement',
	Cash = 'Cash',
}
export enum ToAccountType {
	Individual = 'Individual',
	Settlement = 'Settlement',
	Cash = 'Cash',
}
/**
 * @description Финансовая операция
 */
export type TransactionEntity = {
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
	type: TransactionType;
	/**
	 * @description Название транзакции
	 * @type string
	 */
	title: string;
	/**
	 * @description Дата транзакции в формате ISO 8601
	 * @type string, date-time
	 */
	date: Date;
	/**
	 * @description Комментарий к транзакции
	 * @type string
	 */
	comment?: string | null;
	/**
	 * @description Общая сумма транзакции
	 * @type number
	 */
	amount: number;
	/**
	 * @description Идентификатор счета-отправителя (для расхода и переводов)
	 * @type integer
	 */
	fromAccountId?: number | null;
	/**
	 * @description Счет отправителя
	 * @type object
	 */
	fromAccount?: {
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
		 * @description Тип счета
		 * @type string
		 */
		type: FromAccountType;
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Корр. счет
		 * @type string
		 */
		correspondentAccount?: string | null;
		/**
		 * @description Номер счета
		 * @type string
		 */
		number?: string | null;
		/**
		 * @description БИК
		 * @type string
		 */
		bankCode?: string | null;
		/**
		 * @description Название банка
		 * @type string
		 */
		bankName: string | null;
	} | null;
	/**
	 * @description Идентификатор счета-получателя (для поступлений и переводов)
	 * @type integer
	 */
	toAccountId?: number | null;
	/**
	 * @description Счет получателя
	 * @type object
	 */
	toAccount?: {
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
		 * @description Тип счета
		 * @type string
		 */
		type: ToAccountType;
		/**
		 * @description Название
		 * @type string
		 */
		title: string;
		/**
		 * @description Корр. счет
		 * @type string
		 */
		correspondentAccount?: string | null;
		/**
		 * @description Номер счета
		 * @type string
		 */
		number?: string | null;
		/**
		 * @description БИК
		 * @type string
		 */
		bankCode?: string | null;
		/**
		 * @description Название банка
		 * @type string
		 */
		bankName: string | null;
	} | null;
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
	 * @description Идентификатор контрагента
	 * @type integer
	 */
	counterpartyId?: number | null;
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
	/**
	 * @description Общая сумма денежных потоков
	 * @type number
	 */
	cashFlowsAmount: number;
};
