import type { GetTaskEntitiesResponse } from '../GetTaskEntitiesResponse';

export type GetTaskEntitiesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetTaskEntities200 = GetTaskEntitiesResponse;
export type GetTaskEntitiesQueryResponse = GetTaskEntitiesResponse;
export type GetTaskEntitiesQuery = {
	Response: GetTaskEntitiesQueryResponse;
	PathParams: GetTaskEntitiesPathParams;
};
