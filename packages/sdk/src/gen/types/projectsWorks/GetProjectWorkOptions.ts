import type { GetProjectWorkOptionsResponse } from '../GetProjectWorkOptionsResponse';

export type GetProjectWorkOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	stageId?: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetProjectWorkOptions200 = GetProjectWorkOptionsResponse;
export type GetProjectWorkOptionsQueryResponse = GetProjectWorkOptionsResponse;
export type GetProjectWorkOptionsQuery = {
	Response: GetProjectWorkOptionsQueryResponse;
	QueryParams: GetProjectWorkOptionsQueryParams;
};
