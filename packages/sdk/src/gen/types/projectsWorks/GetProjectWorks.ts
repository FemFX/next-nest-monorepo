import type { GetProjectWorksResponse } from '../GetProjectWorksResponse';

export type GetProjectWorksQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	stageId?: number;
};
export type GetProjectWorks200 = GetProjectWorksResponse;
export type GetProjectWorksQueryResponse = GetProjectWorksResponse;
export type GetProjectWorksQuery = {
	Response: GetProjectWorksQueryResponse;
	QueryParams: GetProjectWorksQueryParams;
};
