import type { CreateProjectWorkChecklistItemDto } from '../CreateProjectWorkChecklistItemDto';
import type { ProjectWorkChecklistItemEntity } from '../ProjectWorkChecklistItemEntity';

export type CreateProjectWorkChecklistItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type CreateProjectWorkChecklistItem200 = ProjectWorkChecklistItemEntity;
export type CreateProjectWorkChecklistItemMutationRequest =
	CreateProjectWorkChecklistItemDto;
export type CreateProjectWorkChecklistItemMutationResponse =
	ProjectWorkChecklistItemEntity;
export type CreateProjectWorkChecklistItemMutation = {
	Response: CreateProjectWorkChecklistItemMutationResponse;
	Request: CreateProjectWorkChecklistItemMutationRequest;
	PathParams: CreateProjectWorkChecklistItemPathParams;
};
