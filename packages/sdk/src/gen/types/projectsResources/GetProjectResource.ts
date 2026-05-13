import type { ProjectResourceEntity } from '../ProjectResourceEntity';

export type GetProjectResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetProjectResource200 = ProjectResourceEntity;
export type GetProjectResourceQueryResponse = ProjectResourceEntity;
export type GetProjectResourceQuery = {
	Response: GetProjectResourceQueryResponse;
	PathParams: GetProjectResourcePathParams;
};
