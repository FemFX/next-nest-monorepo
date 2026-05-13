import type { UnitMeasureEntity } from '../UnitMeasureEntity';

export type DeleteUnitMeasurePathParams = {
	/**
	 * @description Уникальный идентификатор единицы измерения
	 * @type number
	 */
	id: number;
};
export type DeleteUnitMeasure200 = UnitMeasureEntity;
export type DeleteUnitMeasureMutationResponse = UnitMeasureEntity;
export type DeleteUnitMeasureMutation = {
	Response: DeleteUnitMeasureMutationResponse;
	PathParams: DeleteUnitMeasurePathParams;
};
