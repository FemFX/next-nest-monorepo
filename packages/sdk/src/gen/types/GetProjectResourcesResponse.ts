import type { CounterpartyCategory } from './CounterpartyCategory';
import type { CounterpartyType } from './CounterpartyType';
import type { ResourceType } from './ResourceType';
import type { UnitMeasureEntity } from './UnitMeasureEntity';

export type GetProjectResourcesResponse = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
	/**
	 * @type string
	 */
	type: ResourceType;
	/**
	 * @description Название
	 * @type string
	 */
	title: string;
	comment?: string | null;
	/**
	 * @description Плановый объем ресурса
	 * @type number
	 */
	planVolume: number;
	/**
	 * @description Фактический объем ресурса
	 * @type number
	 */
	actualVolume: number;
	/**
	 * @description Заказанный объем ресурса
	 * @type number
	 */
	orderedVolume: number;
	/**
	 * @description Доставленный объем ресурса
	 * @type number
	 */
	deliveredVolume: number;
	/**
	 * @type array
	 */
	orderIds: number[];
	/**
	 * @description Стоимость единицы ресурса
	 * @type number
	 */
	planUnitPrice: number;
	/**
	 * @description Отличие стоимости от справочника
	 * @type number
	 */
	planUnitPriceDifference: number;
	/**
	 * @description Стоимость единицы ресурса
	 * @type number
	 */
	actualUnitPrice: number;
	/**
	 * @description Отличие стоимости от справочника
	 * @type number
	 */
	actualUnitPriceDifference: number;
	/**
	 * @description Плановая сумма
	 * @type number
	 */
	planAmount: number;
	/**
	 * @description Фактическая сумма
	 * @type number
	 */
	actualAmount: number;
	/**
	 * @description Заказанная сумма
	 * @type number
	 */
	orderedAmount: number;
	/**
	 * @type number
	 */
	actualPrice: number;
	/**
	 * @description Дата, к которой требуется ресурс
	 */
	neededAt: Date | Date | number | Date;
	/**
	 * @default false
	 * @type boolean
	 */
	isOverhead: boolean;
	/**
	 * @default false
	 * @type boolean
	 */
	isCanceled: boolean;
	supplier: {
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
	} | null;
	/**
	 * @type object
	 */
	unitMeasure: UnitMeasureEntity;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	unitMeasureId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
	/**
	 * @type string
	 */
	workTitle: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
	/**
	 * @type string
	 */
	projectTitle: string;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
}[];
