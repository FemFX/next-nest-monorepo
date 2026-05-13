import type { StageEntity } from '../StageEntity';

export type GetStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetStage200 = StageEntity;
export type GetStageQueryResponse = StageEntity;
export type GetStageQuery = {
	Response: GetStageQueryResponse;
	PathParams: GetStagePathParams;
};
