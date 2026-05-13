import type { GetProjectStagesResponse } from '../GetProjectStagesResponse';

export type GetProjectStagesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectStages200 = GetProjectStagesResponse;
export type GetProjectStagesQueryResponse = GetProjectStagesResponse;
export type GetProjectStagesQuery = {
	Response: GetProjectStagesQueryResponse;
	PathParams: GetProjectStagesPathParams;
};
