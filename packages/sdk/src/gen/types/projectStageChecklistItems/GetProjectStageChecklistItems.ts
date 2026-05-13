import type { GetProjectStageChecklistItemsResponse } from '../GetProjectStageChecklistItemsResponse';

export type GetProjectStageChecklistItemsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type GetProjectStageChecklistItems200 =
	GetProjectStageChecklistItemsResponse;
export type GetProjectStageChecklistItemsQueryResponse =
	GetProjectStageChecklistItemsResponse;
export type GetProjectStageChecklistItemsQuery = {
	Response: GetProjectStageChecklistItemsQueryResponse;
	PathParams: GetProjectStageChecklistItemsPathParams;
};
