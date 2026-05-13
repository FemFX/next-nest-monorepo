import type { GetProjectDocumentationFilesResponse } from '../GetProjectDocumentationFilesResponse';

export type GetProjectDocumentationFilesPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type GetProjectDocumentationFiles200 =
	GetProjectDocumentationFilesResponse;
export type GetProjectDocumentationFilesQueryResponse =
	GetProjectDocumentationFilesResponse;
export type GetProjectDocumentationFilesQuery = {
	Response: GetProjectDocumentationFilesQueryResponse;
	PathParams: GetProjectDocumentationFilesPathParams;
};
