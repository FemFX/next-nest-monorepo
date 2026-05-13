import type { ProjectWorkEntity } from '../ProjectWorkEntity';

export type GetProjectWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectWork200 = ProjectWorkEntity;
export type GetProjectWorkQueryResponse = ProjectWorkEntity;
export type GetProjectWorkQuery = {
	Response: GetProjectWorkQueryResponse;
	PathParams: GetProjectWorkPathParams;
};
