import type { UnitMeasureEntity } from '../UnitMeasureEntity';
import type { UpdateUnitMeasureDto } from '../UpdateUnitMeasureDto';

export type UpdateUnitMeasurePathParams = {
	/**
	 * @description Уникальный идентификатор единицы измерения
	 * @type number
	 */
	id: number;
};
export type UpdateUnitMeasure200 = UnitMeasureEntity;
export type UpdateUnitMeasureMutationRequest = UpdateUnitMeasureDto;
export type UpdateUnitMeasureMutationResponse = UnitMeasureEntity;
export type UpdateUnitMeasureMutation = {
	Response: UpdateUnitMeasureMutationResponse;
	Request: UpdateUnitMeasureMutationRequest;
	PathParams: UpdateUnitMeasurePathParams;
};
