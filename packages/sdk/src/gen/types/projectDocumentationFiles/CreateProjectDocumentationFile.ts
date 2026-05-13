import type { CreateProjectDocumentationFileDto } from '../CreateProjectDocumentationFileDto';
import type { ProjectDocumentationFileEntity } from '../ProjectDocumentationFileEntity';

export type CreateProjectDocumentationFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectDocumentationFile200 = ProjectDocumentationFileEntity;
export type CreateProjectDocumentationFileMutationRequest =
	CreateProjectDocumentationFileDto;
export type CreateProjectDocumentationFileMutationResponse =
	ProjectDocumentationFileEntity;
export type CreateProjectDocumentationFileMutation = {
	Response: CreateProjectDocumentationFileMutationResponse;
	Request: CreateProjectDocumentationFileMutationRequest;
	PathParams: CreateProjectDocumentationFilePathParams;
};
