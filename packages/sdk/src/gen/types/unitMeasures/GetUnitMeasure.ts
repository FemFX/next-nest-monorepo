import type { UnitMeasureEntity } from '../UnitMeasureEntity';

export type GetUnitMeasurePathParams = {
	/**
	 * @description Уникальный идентификатор единицы измерения
	 * @type number
	 */
	id: number;
};
export type GetUnitMeasure200 = UnitMeasureEntity;
export type GetUnitMeasureQueryResponse = UnitMeasureEntity;
export type GetUnitMeasureQuery = {
	Response: GetUnitMeasureQueryResponse;
	PathParams: GetUnitMeasurePathParams;
};
