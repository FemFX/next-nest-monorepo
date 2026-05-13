import type { ProjectWorkEntity } from '../ProjectWorkEntity';

export type DeleteProjectWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type DeleteProjectWork200 = ProjectWorkEntity;
export type DeleteProjectWorkMutationResponse = ProjectWorkEntity;
export type DeleteProjectWorkMutation = {
	Response: DeleteProjectWorkMutationResponse;
	PathParams: DeleteProjectWorkPathParams;
};
