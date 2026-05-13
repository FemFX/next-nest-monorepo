import type { GetFilesResponse } from '../GetFilesResponse';

export type GetFilesQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	folderId?: number;
};
export type GetFiles200 = GetFilesResponse;
export type GetFilesQueryResponse = GetFilesResponse;
export type GetFilesQuery = {
	Response: GetFilesQueryResponse;
	QueryParams: GetFilesQueryParams;
};
