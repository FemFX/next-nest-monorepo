import type { CreateProjectMediaDto } from '../CreateProjectMediaDto';
import type { PathMediableEntity } from '../PathMediableEntity';
import type { ProjectMediaEntity } from '../ProjectMediaEntity';

export type CreateProjectMediaPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	entityId: number;
	/**
	 * @type string
	 */
	entityType: PathMediableEntity;
};
export type CreateProjectMedia200 = ProjectMediaEntity;
export type CreateProjectMediaMutationRequest = CreateProjectMediaDto;
export type CreateProjectMediaMutationResponse = ProjectMediaEntity;
export type CreateProjectMediaMutation = {
	Response: CreateProjectMediaMutationResponse;
	Request: CreateProjectMediaMutationRequest;
	PathParams: CreateProjectMediaPathParams;
};
