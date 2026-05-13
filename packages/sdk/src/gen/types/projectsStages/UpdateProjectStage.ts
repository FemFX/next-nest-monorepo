import type { ProjectStageEntity } from '../ProjectStageEntity';
import type { UpdateProjectStageDto } from '../UpdateProjectStageDto';

export type UpdateProjectStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectStage200 = ProjectStageEntity;
export type UpdateProjectStageMutationRequest = UpdateProjectStageDto;
export type UpdateProjectStageMutationResponse = ProjectStageEntity;
export type UpdateProjectStageMutation = {
	Response: UpdateProjectStageMutationResponse;
	Request: UpdateProjectStageMutationRequest;
	PathParams: UpdateProjectStagePathParams;
};
