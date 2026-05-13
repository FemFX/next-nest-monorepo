import type { ProjectEntity } from '../ProjectEntity';

export type GetProjectPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProject200 = ProjectEntity;
export type GetProjectQueryResponse = ProjectEntity;
export type GetProjectQuery = {
	Response: GetProjectQueryResponse;
	PathParams: GetProjectPathParams;
};
