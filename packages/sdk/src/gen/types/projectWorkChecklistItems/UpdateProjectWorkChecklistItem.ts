import type { ProjectWorkChecklistItemEntity } from '../ProjectWorkChecklistItemEntity';
import type { UpdateProjectWorkChecklistItemDto } from '../UpdateProjectWorkChecklistItemDto';

export type UpdateProjectWorkChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectWorkChecklistItem200 = ProjectWorkChecklistItemEntity;
export type UpdateProjectWorkChecklistItemMutationRequest =
	UpdateProjectWorkChecklistItemDto;
export type UpdateProjectWorkChecklistItemMutationResponse =
	ProjectWorkChecklistItemEntity;
export type UpdateProjectWorkChecklistItemMutation = {
	Response: UpdateProjectWorkChecklistItemMutationResponse;
	Request: UpdateProjectWorkChecklistItemMutationRequest;
	PathParams: UpdateProjectWorkChecklistItemPathParams;
};
