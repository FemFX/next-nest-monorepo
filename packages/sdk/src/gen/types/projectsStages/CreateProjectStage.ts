import type { CreateProjectStageDto } from '../CreateProjectStageDto';
import type { ProjectStageEntity } from '../ProjectStageEntity';

export type CreateProjectStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type CreateProjectStage200 = ProjectStageEntity;
export type CreateProjectStageMutationRequest = CreateProjectStageDto;
export type CreateProjectStageMutationResponse = ProjectStageEntity;
export type CreateProjectStageMutation = {
	Response: CreateProjectStageMutationResponse;
	Request: CreateProjectStageMutationRequest;
	PathParams: CreateProjectStagePathParams;
};
