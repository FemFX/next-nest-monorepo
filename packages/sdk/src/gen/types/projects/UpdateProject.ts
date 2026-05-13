import type { ProjectEntity } from '../ProjectEntity';
import type { UpdateProjectDto } from '../UpdateProjectDto';

export type UpdateProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProject200 = ProjectEntity;
export type UpdateProjectMutationRequest = UpdateProjectDto;
export type UpdateProjectMutationResponse = ProjectEntity;
export type UpdateProjectMutation = {
	Response: UpdateProjectMutationResponse;
	Request: UpdateProjectMutationRequest;
	PathParams: UpdateProjectPathParams;
};
