import type { ProjectStageChecklistItemEntity } from '../ProjectStageChecklistItemEntity';
import type { UpdateProjectStageChecklistItemDto } from '../UpdateProjectStageChecklistItemDto';

export type UpdateProjectStageChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectStageChecklistItem200 =
	ProjectStageChecklistItemEntity;
export type UpdateProjectStageChecklistItemMutationRequest =
	UpdateProjectStageChecklistItemDto;
export type UpdateProjectStageChecklistItemMutationResponse =
	ProjectStageChecklistItemEntity;
export type UpdateProjectStageChecklistItemMutation = {
	Response: UpdateProjectStageChecklistItemMutationResponse;
	Request: UpdateProjectStageChecklistItemMutationRequest;
	PathParams: UpdateProjectStageChecklistItemPathParams;
};
