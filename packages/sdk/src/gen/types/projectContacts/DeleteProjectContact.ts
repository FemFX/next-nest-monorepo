import type { ProjectContactEntity } from '../ProjectContactEntity';

export type DeleteProjectContactPathParams = {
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
export type DeleteProjectContact200 = ProjectContactEntity;
export type DeleteProjectContactMutationResponse = ProjectContactEntity;
export type DeleteProjectContactMutation = {
	Response: DeleteProjectContactMutationResponse;
	PathParams: DeleteProjectContactPathParams;
};
