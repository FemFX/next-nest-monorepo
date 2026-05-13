import type { GetProjectStageOptionsResponse } from '../GetProjectStageOptionsResponse';

export type GetProjectStageOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetProjectStageOptions200 = GetProjectStageOptionsResponse;
export type GetProjectStageOptionsQueryResponse =
	GetProjectStageOptionsResponse;
export type GetProjectStageOptionsQuery = {
	Response: GetProjectStageOptionsQueryResponse;
	QueryParams: GetProjectStageOptionsQueryParams;
};
