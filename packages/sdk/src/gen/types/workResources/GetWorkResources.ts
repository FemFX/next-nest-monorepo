import type { GetWorkResourcesResponse } from '../GetWorkResourcesResponse';

export type GetWorkResourcesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type GetWorkResources200 = GetWorkResourcesResponse;
export type GetWorkResourcesQueryResponse = GetWorkResourcesResponse;
export type GetWorkResourcesQuery = {
	Response: GetWorkResourcesQueryResponse;
	PathParams: GetWorkResourcesPathParams;
};
