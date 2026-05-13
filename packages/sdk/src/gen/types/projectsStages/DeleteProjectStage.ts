import type { ProjectStageEntity } from '../ProjectStageEntity';

export type DeleteProjectStagePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectStage200 = ProjectStageEntity;
export type DeleteProjectStageMutationResponse = ProjectStageEntity;
export type DeleteProjectStageMutation = {
	Response: DeleteProjectStageMutationResponse;
	PathParams: DeleteProjectStagePathParams;
};
