import type { CreateUnitMeasureDto } from '../CreateUnitMeasureDto';
import type { UnitMeasureEntity } from '../UnitMeasureEntity';

export type CreateUnitMeasure201 = UnitMeasureEntity;
export type CreateUnitMeasureMutationRequest = CreateUnitMeasureDto;
export type CreateUnitMeasureMutationResponse = UnitMeasureEntity;
export type CreateUnitMeasureMutation = {
	Response: CreateUnitMeasureMutationResponse;
	Request: CreateUnitMeasureMutationRequest;
};
