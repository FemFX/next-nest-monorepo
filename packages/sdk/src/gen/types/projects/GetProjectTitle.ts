import type { GetProjectTitleResponse } from '../GetProjectTitleResponse';

export type GetProjectTitlePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectTitle200 = GetProjectTitleResponse;
export type GetProjectTitleQueryResponse = GetProjectTitleResponse;
export type GetProjectTitleQuery = {
	Response: GetProjectTitleQueryResponse;
	PathParams: GetProjectTitlePathParams;
};
