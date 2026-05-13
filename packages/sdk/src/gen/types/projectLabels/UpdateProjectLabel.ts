import type { ProjectLabelEntity } from '../ProjectLabelEntity';
import type { UpdateProjectLabelDto } from '../UpdateProjectLabelDto';

export type UpdateProjectLabelPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectLabel200 = ProjectLabelEntity;
export type UpdateProjectLabelMutationRequest = UpdateProjectLabelDto;
export type UpdateProjectLabelMutationResponse = ProjectLabelEntity;
export type UpdateProjectLabelMutation = {
	Response: UpdateProjectLabelMutationResponse;
	Request: UpdateProjectLabelMutationRequest;
	PathParams: UpdateProjectLabelPathParams;
};
