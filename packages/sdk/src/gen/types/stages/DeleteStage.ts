import type { StageEntity } from '../StageEntity';

export type DeleteStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteStage200 = StageEntity;
export type DeleteStageMutationResponse = StageEntity;
export type DeleteStageMutation = {
	Response: DeleteStageMutationResponse;
	PathParams: DeleteStagePathParams;
};
