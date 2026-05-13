import type { WorkEntity } from '../WorkEntity';

export type GetWorkPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetWork200 = WorkEntity;
export type GetWorkQueryResponse = WorkEntity;
export type GetWorkQuery = {
	Response: GetWorkQueryResponse;
	PathParams: GetWorkPathParams;
};
