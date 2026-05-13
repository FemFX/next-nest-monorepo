import type { ProjectWorkEntity } from '../ProjectWorkEntity';
import type { UpdateProjectWorkDto } from '../UpdateProjectWorkDto';

export type UpdateProjectWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectWork200 = ProjectWorkEntity;
export type UpdateProjectWorkMutationRequest = UpdateProjectWorkDto;
export type UpdateProjectWorkMutationResponse = ProjectWorkEntity;
export type UpdateProjectWorkMutation = {
	Response: UpdateProjectWorkMutationResponse;
	Request: UpdateProjectWorkMutationRequest;
	PathParams: UpdateProjectWorkPathParams;
};
