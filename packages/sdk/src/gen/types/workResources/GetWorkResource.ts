import type { ResourceOnWorkEntity } from '../ResourceOnWorkEntity';

export type GetWorkResourcePathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	resourceId: number;
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	workId: number;
};
export type GetWorkResource200 = ResourceOnWorkEntity;
export type GetWorkResourceQueryResponse = ResourceOnWorkEntity;
export type GetWorkResourceQuery = {
	Response: GetWorkResourceQueryResponse;
	PathParams: GetWorkResourcePathParams;
};
