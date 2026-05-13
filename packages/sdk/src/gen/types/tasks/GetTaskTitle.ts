import type { GetTaskTitleResponse } from '../GetTaskTitleResponse';

export type GetTaskTitlePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetTaskTitle200 = GetTaskTitleResponse;
export type GetTaskTitleQueryResponse = GetTaskTitleResponse;
export type GetTaskTitleQuery = {
	Response: GetTaskTitleQueryResponse;
	PathParams: GetTaskTitlePathParams;
};
