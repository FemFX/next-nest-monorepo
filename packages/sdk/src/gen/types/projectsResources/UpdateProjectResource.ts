import type { ProjectResourceEntity } from '../ProjectResourceEntity';
import type { UpdateProjectResourceDto } from '../UpdateProjectResourceDto';

export type UpdateProjectResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectResource200 = ProjectResourceEntity;
export type UpdateProjectResourceMutationRequest = UpdateProjectResourceDto;
export type UpdateProjectResourceMutationResponse = ProjectResourceEntity;
export type UpdateProjectResourceMutation = {
	Response: UpdateProjectResourceMutationResponse;
	Request: UpdateProjectResourceMutationRequest;
	PathParams: UpdateProjectResourcePathParams;
};
