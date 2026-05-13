import type { ResourceType } from './ResourceType';
import type { UnitMeasureEntity } from './UnitMeasureEntity';

export type GetStagesResponse = {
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
	description: string | null;
	/**
	 * @type array
	 */
	works: {
		/**
		 * @type object
		 */
		work: {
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
			description: string | null;
			/**
			 * @description Базовая продолжительность (дни)
			 * @type number
			 */
			duration: number;
			/**
			 * @description Цена за единицу
			 * @type number
			 */
			unitPrice: number;
			/**
			 * @type object
			 */
			unitMeasure: UnitMeasureEntity;
			/**
			 * @description Id единицы измерения из справочника
			 * @type number
			 */
			unitMeasureId: number;
			/**
			 * @type array
			 */
			resources: {
				/**
				 * @description Объем ресурса, который необходимо заказать в рамках этой работы
				 * @type number
				 */
				volume: number;
				/**
				 * @type boolean
				 */
				volumeFrozen: boolean;
				/**
				 * @type object
				 */
				resource: {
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
					type: ResourceType;
					/**
					 * @description Название
					 * @type string
					 */
					title: string;
					description: string | null;
					url: string | null;
					/**
					 * @description Стоимость единицы ресурса
					 * @type number
					 */
					unitPrice: number;
					/**
					 * @type object
					 */
					unitMeasure: UnitMeasureEntity;
					/**
					 * @description Id единицы измерения из справочника
					 * @type number
					 */
					unitMeasureId: number;
					/**
					 * @description Флаг ресурса с целочисленным объемом
					 * @type boolean
					 */
					isInteger: boolean;
					/**
					 * @description Флаг архивирования
					 * @type boolean
					 */
					isArchived: boolean;
				};
				/**
				 * @description Id ресурса
				 * @type number
				 */
				resourceId: number;
				/**
				 * @description Id работы
				 * @type number
				 */
				workId: number;
			}[];
			/**
			 * @type array
			 */
			checklistItems: string[];
			/**
			 * @description Флаг архивирования
			 * @type boolean
			 */
			isArchived: boolean;
		};
		/**
		 * @description Id работы
		 * @type number
		 */
		workId: number;
		/**
		 * @description Id этапа
		 * @type number
		 */
		stageId: number;
	}[];
	/**
	 * @type array
	 */
	checklistItems: string[];
	/**
	 * @description Флаг архивирования
	 * @type boolean
	 */
	isArchived: boolean;
}[];
