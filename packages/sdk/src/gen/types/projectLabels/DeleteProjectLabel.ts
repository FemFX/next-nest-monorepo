import type { ProjectLabelEntity } from '../ProjectLabelEntity';

export type DeleteProjectLabelPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectLabel200 = ProjectLabelEntity;
export type DeleteProjectLabelMutationResponse = ProjectLabelEntity;
export type DeleteProjectLabelMutation = {
	Response: DeleteProjectLabelMutationResponse;
	PathParams: DeleteProjectLabelPathParams;
};
