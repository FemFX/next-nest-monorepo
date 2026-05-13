import type { GetProjectResourcesResponse } from '../GetProjectResourcesResponse';
import type { ProjectStatus } from '../ProjectStatus';

export type GetProjectResourcesQueryParams = {
	/**
	 * @type string | undefined
	 */
	projectStatus?: ProjectStatus;
	/**
	 * @type number | undefined
	 */
	projectId?: number;
	/**
	 * @type number | undefined
	 */
	workId?: number;
};
export type GetProjectResources200 = GetProjectResourcesResponse;
export type GetProjectResourcesQueryResponse = GetProjectResourcesResponse;
export type GetProjectResourcesQuery = {
	Response: GetProjectResourcesQueryResponse;
	QueryParams: GetProjectResourcesQueryParams;
};
