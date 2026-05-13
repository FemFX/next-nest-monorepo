import type { StageEntity } from '../StageEntity';
import type { UpdateStageDto } from '../UpdateStageDto';

export type UpdateStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateStage200 = StageEntity;
export type UpdateStageMutationRequest = UpdateStageDto;
export type UpdateStageMutationResponse = StageEntity;
export type UpdateStageMutation = {
	Response: UpdateStageMutationResponse;
	Request: UpdateStageMutationRequest;
	PathParams: UpdateStagePathParams;
};
