import type { ProjectContactEntity } from '../ProjectContactEntity';
import type { UpdateProjectContactDto } from '../UpdateProjectContactDto';

export type UpdateProjectContactPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	contactId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	projectId: number;
};
export type UpdateProjectContact200 = ProjectContactEntity;
export type UpdateProjectContactMutationRequest = UpdateProjectContactDto;
export type UpdateProjectContactMutationResponse = ProjectContactEntity;
export type UpdateProjectContactMutation = {
	Response: UpdateProjectContactMutationResponse;
	Request: UpdateProjectContactMutationRequest;
	PathParams: UpdateProjectContactPathParams;
};
