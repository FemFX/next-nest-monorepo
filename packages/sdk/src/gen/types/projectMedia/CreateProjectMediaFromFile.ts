import type { CreateProjectMediaFromFileDto } from '../CreateProjectMediaFromFileDto';
import type { ProjectMediaEntity } from '../ProjectMediaEntity';

export type CreateProjectMediaFromFilePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	fileId: number;
};
export type CreateProjectMediaFromFile200 = ProjectMediaEntity;
export type CreateProjectMediaFromFileMutationRequest =
	CreateProjectMediaFromFileDto;
export type CreateProjectMediaFromFileMutationResponse = ProjectMediaEntity;
export type CreateProjectMediaFromFileMutation = {
	Response: CreateProjectMediaFromFileMutationResponse;
	Request: CreateProjectMediaFromFileMutationRequest;
	PathParams: CreateProjectMediaFromFilePathParams;
};
