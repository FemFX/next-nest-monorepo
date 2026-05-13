import type { GetWorkActsOptionsResponse } from '../GetWorkActsOptionsResponse';

export type GetWorkActsOptionsQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	projectId?: number;
};
export type GetWorkActsOptions200 = GetWorkActsOptionsResponse;
export type GetWorkActsOptionsQueryResponse = GetWorkActsOptionsResponse;
export type GetWorkActsOptionsQuery = {
	Response: GetWorkActsOptionsQueryResponse;
	QueryParams: GetWorkActsOptionsQueryParams;
};
