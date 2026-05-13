import type { ResourceType } from './ResourceType';
import type { UnitMeasureEntity } from './UnitMeasureEntity';

export type GetResourcesOptionsResponse = {
	/**
	 * @description Ключ
	 * @type string
	 */
	value: string;
	/**
	 * @description Значение
	 * @type string
	 */
	content: string;
	/**
	 * @type object
	 */
	data: {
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
}[];
