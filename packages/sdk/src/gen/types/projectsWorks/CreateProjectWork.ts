import type { CreateProjectWorkDto } from '../CreateProjectWorkDto';
import type { ProjectWorkEntity } from '../ProjectWorkEntity';

export type CreateProjectWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type CreateProjectWork200 = ProjectWorkEntity;
export type CreateProjectWorkMutationRequest = CreateProjectWorkDto;
export type CreateProjectWorkMutationResponse = ProjectWorkEntity;
export type CreateProjectWorkMutation = {
	Response: CreateProjectWorkMutationResponse;
	Request: CreateProjectWorkMutationRequest;
	PathParams: CreateProjectWorkPathParams;
};
