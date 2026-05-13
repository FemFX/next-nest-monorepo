import type { ResourceType } from './ResourceType';

export type UpdateResourceDto = {
	/**
	 * @type string | undefined
	 */
	type?: ResourceType;
	/**
	 * @description Название
	 * @type string | undefined
	 */
	title?: string;
	description?: string | null;
	url?: string | null;
	/**
	 * @description Стоимость единицы ресурса
	 * @type number | undefined
	 */
	unitPrice?: number;
	/**
	 * @description Флаг ресурса с целочисленным объемом
	 * @type boolean | undefined
	 */
	isInteger?: boolean;
	/**
	 * @description Id единицы измерения из справочника
	 * @type number | undefined
	 */
	unitMeasureId?: number;
	/**
	 * @description Флаг архивирования
	 * @type boolean | undefined
	 */
	isArchived?: boolean;
};
