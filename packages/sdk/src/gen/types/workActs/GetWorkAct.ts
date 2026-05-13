import type { WorkActEntity } from '../WorkActEntity';

export type GetWorkActPathParams = {
	/**
	 * @description Уникальный идентификатор
	 * @type number
	 */
	id: number;
};
export type GetWorkAct200 = WorkActEntity;
export type GetWorkActQueryResponse = WorkActEntity;
export type GetWorkActQuery = {
	Response: GetWorkActQueryResponse;
	PathParams: GetWorkActPathParams;
};
