import type { GetWorkActItemsResponse } from '../GetWorkActItemsResponse';

export type GetWorkActItemsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetWorkActItems200 = GetWorkActItemsResponse;
export type GetWorkActItemsQueryResponse = GetWorkActItemsResponse;
export type GetWorkActItemsQuery = {
	Response: GetWorkActItemsQueryResponse;
	PathParams: GetWorkActItemsPathParams;
};
