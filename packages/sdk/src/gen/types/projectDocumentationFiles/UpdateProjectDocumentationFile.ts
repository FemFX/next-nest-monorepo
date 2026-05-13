import type { ProjectDocumentationFileEntity } from '../ProjectDocumentationFileEntity';
import type { UpdateProjectDocumentationFileDto } from '../UpdateProjectDocumentationFileDto';

export type UpdateProjectDocumentationFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectDocumentationFile200 = ProjectDocumentationFileEntity;
export type UpdateProjectDocumentationFileMutationRequest =
	UpdateProjectDocumentationFileDto;
export type UpdateProjectDocumentationFileMutationResponse =
	ProjectDocumentationFileEntity;
export type UpdateProjectDocumentationFileMutation = {
	Response: UpdateProjectDocumentationFileMutationResponse;
	Request: UpdateProjectDocumentationFileMutationRequest;
	PathParams: UpdateProjectDocumentationFilePathParams;
};
