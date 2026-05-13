import type { ResourceEntity } from '../ResourceEntity';

export type GetResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetResource200 = ResourceEntity;
export type GetResourceQueryResponse = ResourceEntity;
export type GetResourceQuery = {
	Response: GetResourceQueryResponse;
	PathParams: GetResourcePathParams;
};
