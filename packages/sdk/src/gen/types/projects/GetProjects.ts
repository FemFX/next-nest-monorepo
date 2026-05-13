import type { GetProjectsResponse } from '../GetProjectsResponse';
import type { ProjectStatus } from '../ProjectStatus';

export type GetProjectsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	userId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	taskId?: number;
	/**
	 * @type string | undefined
	 */
	status?: ProjectStatus;
};
export type GetProjects200 = GetProjectsResponse;
export type GetProjectsQueryResponse = GetProjectsResponse;
export type GetProjectsQuery = {
	Response: GetProjectsQueryResponse;
	QueryParams: GetProjectsQueryParams;
};
