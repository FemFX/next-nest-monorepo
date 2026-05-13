import type { WorkActItemEntity } from '../WorkActItemEntity';

export type GetWorkActItemPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetWorkActItem200 = WorkActItemEntity;
export type GetWorkActItemQueryResponse = WorkActItemEntity;
export type GetWorkActItemQuery = {
	Response: GetWorkActItemQueryResponse;
	PathParams: GetWorkActItemPathParams;
};
