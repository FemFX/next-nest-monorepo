import type { ResourceType } from './ResourceType';

export type CreateResourceDto = {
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
	 * @description Флаг ресурса с целочисленным объемом
	 * @type boolean
	 */
	isInteger: boolean;
	/**
	 * @description Id единицы измерения из справочника
	 * @type number
	 */
	unitMeasureId: number;
};
