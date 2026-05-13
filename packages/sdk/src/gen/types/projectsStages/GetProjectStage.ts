import type { ProjectStageEntity } from '../ProjectStageEntity';

export type GetProjectStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectStage200 = ProjectStageEntity;
export type GetProjectStageQueryResponse = ProjectStageEntity;
export type GetProjectStageQuery = {
	Response: GetProjectStageQueryResponse;
	PathParams: GetProjectStagePathParams;
};
