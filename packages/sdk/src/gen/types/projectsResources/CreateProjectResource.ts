import type { CreateProjectResourceDto } from '../CreateProjectResourceDto';
import type { ProjectResourceEntity } from '../ProjectResourceEntity';

export type CreateProjectResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type CreateProjectResource200 = ProjectResourceEntity;
export type CreateProjectResourceMutationRequest = CreateProjectResourceDto;
export type CreateProjectResourceMutationResponse = ProjectResourceEntity;
export type CreateProjectResourceMutation = {
	Response: CreateProjectResourceMutationResponse;
	Request: CreateProjectResourceMutationRequest;
	PathParams: CreateProjectResourcePathParams;
};
