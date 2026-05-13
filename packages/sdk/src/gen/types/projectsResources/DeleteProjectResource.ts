import type { ProjectResourceEntity } from '../ProjectResourceEntity';

export type DeleteProjectResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectResource200 = ProjectResourceEntity;
export type DeleteProjectResourceMutationResponse = ProjectResourceEntity;
export type DeleteProjectResourceMutation = {
	Response: DeleteProjectResourceMutationResponse;
	PathParams: DeleteProjectResourcePathParams;
};
