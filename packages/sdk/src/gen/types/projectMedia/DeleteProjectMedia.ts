import type { ProjectMediaEntity } from '../ProjectMediaEntity';

export type DeleteProjectMediaPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectMedia200 = ProjectMediaEntity;
export type DeleteProjectMediaMutationResponse = ProjectMediaEntity;
export type DeleteProjectMediaMutation = {
	Response: DeleteProjectMediaMutationResponse;
	PathParams: DeleteProjectMediaPathParams;
};
