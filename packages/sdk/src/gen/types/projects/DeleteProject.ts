import type { ProjectEntity } from '../ProjectEntity';

export type DeleteProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProject200 = ProjectEntity;
export type DeleteProjectMutationResponse = ProjectEntity;
export type DeleteProjectMutation = {
	Response: DeleteProjectMutationResponse;
	PathParams: DeleteProjectPathParams;
};
