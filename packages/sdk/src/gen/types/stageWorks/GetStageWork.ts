import type { WorkOnStageEntity } from '../WorkOnStageEntity';

export type GetStageWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type GetStageWork200 = WorkOnStageEntity;
export type GetStageWorkQueryResponse = WorkOnStageEntity;
export type GetStageWorkQuery = {
	Response: GetStageWorkQueryResponse;
	PathParams: GetStageWorkPathParams;
};
