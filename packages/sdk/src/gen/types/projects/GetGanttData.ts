import type { GetGanttDataResponse } from '../GetGanttDataResponse';

export type GetGanttDataPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetGanttData200 = GetGanttDataResponse;
export type GetGanttDataQueryResponse = GetGanttDataResponse;
export type GetGanttDataQuery = {
	Response: GetGanttDataQueryResponse;
	PathParams: GetGanttDataPathParams;
};
