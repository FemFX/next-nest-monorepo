import type { GetWorkActsResponse } from '../GetWorkActsResponse';

export type GetWorkActsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetWorkActs200 = GetWorkActsResponse;
export type GetWorkActsQueryResponse = GetWorkActsResponse;
export type GetWorkActsQuery = {
	Response: GetWorkActsQueryResponse;
	QueryParams: GetWorkActsQueryParams;
};
