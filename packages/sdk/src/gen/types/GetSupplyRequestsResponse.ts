import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { SupplyRequestStatus } from './SupplyRequestStatus';
import type { UserEntity } from './UserEntity';

export type GetSupplyRequestsResponse = {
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
	 * @description Описание
	 * @type string
	 */
	content: string;
	/**
	 * @type object | undefined
	 */
	client?: {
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
		 * @type string
		 */
		type: CounterpartyType;
		/**
		 * @description Категории контрагента
		 * @type array
		 */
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
		passportIssueDate: (Date | Date | number | Date) | null;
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
	 * @type object | undefined
	 */
	foreman?: {
		/**
		 * @description Идентификатор проекта
		 * @type number
		 */
		projectId: number;
		/**
		 * @type object
		 */
		user: UserEntity;
		/**
		 * @description Уникальный идентификатор
		 * @type number
		 */
		userId: number;
		/**
		 * @description Дата присоединения
		 * @type unknown, date-time
		 */
		assignedAt: Date | Date | number | Date;
		/**
		 * @description Дата последнего обновления
		 * @type unknown, date-time
		 */
		updatedAt: Date | Date | number | Date;
	};
	/**
	 * @type string
	 */
	status: SupplyRequestStatus;
	deadline?: (Date | Date | number | Date) | null;
	deliveryDate?: (Date | Date | number | Date) | null;
	acceptedAt?: (Date | Date | number | Date) | null;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
	/**
	 * @type string
	 */
	projectTitle: string;
}[];
