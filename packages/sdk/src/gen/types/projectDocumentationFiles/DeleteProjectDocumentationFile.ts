import type { ProjectDocumentationFileEntity } from '../ProjectDocumentationFileEntity';

export type DeleteProjectDocumentationFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectDocumentationFile200 = ProjectDocumentationFileEntity;
export type DeleteProjectDocumentationFileMutationResponse =
	ProjectDocumentationFileEntity;
export type DeleteProjectDocumentationFileMutation = {
	Response: DeleteProjectDocumentationFileMutationResponse;
	PathParams: DeleteProjectDocumentationFilePathParams;
};
