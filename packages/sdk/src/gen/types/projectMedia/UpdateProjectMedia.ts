import type { ProjectMediaEntity } from '../ProjectMediaEntity';
import type { UpdateProjectMediaDto } from '../UpdateProjectMediaDto';

export type UpdateProjectMediaPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type UpdateProjectMedia200 = ProjectMediaEntity;
export type UpdateProjectMediaMutationRequest = UpdateProjectMediaDto;
export type UpdateProjectMediaMutationResponse = ProjectMediaEntity;
export type UpdateProjectMediaMutation = {
	Response: UpdateProjectMediaMutationResponse;
	Request: UpdateProjectMediaMutationRequest;
	PathParams: UpdateProjectMediaPathParams;
};
