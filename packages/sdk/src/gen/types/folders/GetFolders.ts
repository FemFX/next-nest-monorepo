import type { GetFoldersResponse } from '../GetFoldersResponse';

export type GetFoldersQueryParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number | undefined
	 */
	parentId?: number;
};
export type GetFolders200 = GetFoldersResponse;
export type GetFoldersQueryResponse = GetFoldersResponse;
export type GetFoldersQuery = {
	Response: GetFoldersQueryResponse;
	QueryParams: GetFoldersQueryParams;
};
