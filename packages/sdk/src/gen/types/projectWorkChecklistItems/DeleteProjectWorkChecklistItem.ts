import type { ProjectWorkChecklistItemEntity } from '../ProjectWorkChecklistItemEntity';

export type DeleteProjectWorkChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectWorkChecklistItem200 = ProjectWorkChecklistItemEntity;
export type DeleteProjectWorkChecklistItemMutationResponse =
	ProjectWorkChecklistItemEntity;
export type DeleteProjectWorkChecklistItemMutation = {
	Response: DeleteProjectWorkChecklistItemMutationResponse;
	PathParams: DeleteProjectWorkChecklistItemPathParams;
};
