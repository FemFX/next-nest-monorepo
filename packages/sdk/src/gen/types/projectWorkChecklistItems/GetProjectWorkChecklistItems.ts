import type { GetProjectWorkChecklistItemsResponse } from '../GetProjectWorkChecklistItemsResponse';

export type GetProjectWorkChecklistItemsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type GetProjectWorkChecklistItems200 =
	GetProjectWorkChecklistItemsResponse;
export type GetProjectWorkChecklistItemsQueryResponse =
	GetProjectWorkChecklistItemsResponse;
export type GetProjectWorkChecklistItemsQuery = {
	Response: GetProjectWorkChecklistItemsQueryResponse;
	PathParams: GetProjectWorkChecklistItemsPathParams;
};
