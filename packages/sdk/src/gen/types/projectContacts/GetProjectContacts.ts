import type { GetProjectContactsResponse } from '../GetProjectContactsResponse';

export type GetProjectContactsPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectContacts200 = GetProjectContactsResponse;
export type GetProjectContactsQueryResponse = GetProjectContactsResponse;
export type GetProjectContactsQuery = {
	Response: GetProjectContactsQueryResponse;
	PathParams: GetProjectContactsPathParams;
};
