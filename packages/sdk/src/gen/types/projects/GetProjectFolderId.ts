import type { GetProjectFolderIdResponse } from '../GetProjectFolderIdResponse';

export type GetProjectFolderIdPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectFolderId200 = GetProjectFolderIdResponse;
export type GetProjectFolderIdQueryResponse = GetProjectFolderIdResponse;
export type GetProjectFolderIdQuery = {
	Response: GetProjectFolderIdQueryResponse;
	PathParams: GetProjectFolderIdPathParams;
};
