import type { GetStageWorksResponse } from '../GetStageWorksResponse';

export type GetStageWorksPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type GetStageWorks200 = GetStageWorksResponse;
export type GetStageWorksQueryResponse = GetStageWorksResponse;
export type GetStageWorksQuery = {
	Response: GetStageWorksQueryResponse;
	PathParams: GetStageWorksPathParams;
};
