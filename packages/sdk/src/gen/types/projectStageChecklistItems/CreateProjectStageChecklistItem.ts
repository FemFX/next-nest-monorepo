import type { CreateProjectStageChecklistItemDto } from '../CreateProjectStageChecklistItemDto';
import type { ProjectStageChecklistItemEntity } from '../ProjectStageChecklistItemEntity';

export type CreateProjectStageChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	stageId: number;
};
export type CreateProjectStageChecklistItem200 =
	ProjectStageChecklistItemEntity;
export type CreateProjectStageChecklistItemMutationRequest =
	CreateProjectStageChecklistItemDto;
export type CreateProjectStageChecklistItemMutationResponse =
	ProjectStageChecklistItemEntity;
export type CreateProjectStageChecklistItemMutation = {
	Response: CreateProjectStageChecklistItemMutationResponse;
	Request: CreateProjectStageChecklistItemMutationRequest;
	PathParams: CreateProjectStageChecklistItemPathParams;
};
