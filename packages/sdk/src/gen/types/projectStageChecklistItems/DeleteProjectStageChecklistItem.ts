import type { ProjectStageChecklistItemEntity } from '../ProjectStageChecklistItemEntity';

export type DeleteProjectStageChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectStageChecklistItem200 =
	ProjectStageChecklistItemEntity;
export type DeleteProjectStageChecklistItemMutationResponse =
	ProjectStageChecklistItemEntity;
export type DeleteProjectStageChecklistItemMutation = {
	Response: DeleteProjectStageChecklistItemMutationResponse;
	PathParams: DeleteProjectStageChecklistItemPathParams;
};
